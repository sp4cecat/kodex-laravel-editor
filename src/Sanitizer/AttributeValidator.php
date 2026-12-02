<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

/**
 * Validates one attribute value against a manifest type and returns the value
 * to write, or null when the attribute must go.
 */
final class AttributeValidator
{
    /** @var array<string, mixed> */
    private array $url;

    /** @var array<string, mixed> */
    private array $anchor;

    /** @var array<string, true> */
    private array $reservedIds = [];

    /** @var array<string, mixed> */
    private array $crop;

    /**
     * @param  (callable(string $kind, string $url): ?string)|null  $urlFilter  a second opinion on URLs that passed
     *                                                                        the checks here (the HTML sanitiser's own URL rules), so both always agree
     */
    public function __construct(Manifest $manifest, private SanitizerOptions $options, private $urlFilter = null)
    {
        $this->url = $manifest->section('url');
        $this->anchor = $manifest->section('anchorId');
        $this->crop = $manifest->section('crop');

        foreach ($this->anchor['reserved'] ?? [] as $name) {
            $this->reservedIds[strtolower((string) $name)] = true;
        }
    }

    /** @param array<string, mixed> $type */
    public function validate(array $type, string $raw): ?string
    {
        return match ($type['type'] ?? '') {
            'enum' => $this->enum($type, $raw),
            'integer' => $this->integer($type, $raw),
            'boolean' => '',
            'text' => $this->text($type, $raw),
            'pattern' => preg_match('/'.str_replace('/', '\/', (string) $type['pattern']).'/', $raw) === 1 ? $raw : null,
            'classes' => $this->classes($type, $raw),
            'url' => $this->url((string) ($type['kind'] ?? 'link'), $raw),
            'anchorId' => $this->anchorId($raw),
            'crop' => $this->crop($raw)?->attribute(),
            default => null,
        };
    }

    public function crop(string $raw): ?Crop
    {
        return Crop::parse($raw, (float) ($this->crop['minSize'] ?? 0.01), (int) ($this->crop['fractionDecimals'] ?? 6));
    }

    /**
     * With an id prefix configured, same-page links must follow the ids they point at.
     */
    public function prefixFragment(string $href): string
    {
        $prefix = $this->options->anchorIdPrefix;
        if ($prefix === '' || ! str_starts_with($href, '#') || $href === '#' || str_starts_with($href, '#'.$prefix)) {
            return $href;
        }

        return '#'.$prefix.substr($href, 1);
    }

    /** @param array<string, mixed> $type */
    private function enum(array $type, string $raw): ?string
    {
        $needle = strtolower(trim($raw));
        foreach ($type['values'] ?? [] as $value) {
            if (strtolower((string) $value) === $needle) {
                return (string) $value;
            }
        }

        return null;
    }

    /** @param array<string, mixed> $type */
    private function integer(array $type, string $raw): ?string
    {
        $raw = trim($raw);
        if (! preg_match('/^\d{1,9}$/', $raw)) {
            return null;
        }

        $number = (int) $raw;
        if ($number < (int) ($type['min'] ?? 0) || $number > (int) ($type['max'] ?? PHP_INT_MAX)) {
            return null;
        }

        return (string) $number;
    }

    /** @param array<string, mixed> $type */
    private function text(array $type, string $raw): string
    {
        // Control characters (other than tab and line breaks) carry no meaning in a label.
        $raw = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $raw) ?? '';

        return trim(mb_substr(trim($raw), 0, (int) ($type['maxLength'] ?? 1000)));
    }

    /** @param array<string, mixed> $type */
    private function classes(array $type, string $raw): ?string
    {
        $tokens = preg_split('/\s+/', trim($raw), -1, PREG_SPLIT_NO_EMPTY) ?: [];
        $kept = [];

        foreach ($tokens as $token) {
            $allowed = match (true) {
                isset($type['fixed']) => in_array($token, $type['fixed'], true),
                isset($type['pattern']) => preg_match('/'.$type['pattern'].'/', $token) === 1,
                ($type['from'] ?? '') === 'config' => in_array($token, $this->options->allowedClasses, true),
                default => false,
            };

            if ($allowed && ! in_array($token, $kept, true)) {
                $kept[] = $token;
            }
        }

        if (isset($type['maxItems'])) {
            $kept = array_slice($kept, 0, (int) $type['maxItems']);
        }

        return $kept === [] ? null : implode(' ', $kept);
    }

    private function url(string $kind, string $raw): ?string
    {
        $rules = $this->url[$kind] ?? null;
        if ($rules === null) {
            return null;
        }

        $value = trim($raw, " \t\n\r\f");
        if ($value === '') {
            return null;
        }

        if (preg_match('/^([A-Za-z][A-Za-z0-9+.-]*):/', $value, $m)) {
            $scheme = strtolower($m[1]);

            if ($scheme === 'data') {
                return $this->options->allowDataImages
                    && isset($rules['dataPattern'])
                    && preg_match('/'.str_replace('/', '\/', $rules['dataPattern']).'/', $value) === 1
                    ? $this->secondOpinion($kind, $value)
                    : null;
            }
        } else {
            $scheme = null;
        }

        $value = str_replace(' ', '%20', $value);

        // No control characters, whitespace, backslashes or markup characters anywhere in a URL.
        if (strlen($value) > (int) ($this->url['maxLength'] ?? 2048) || preg_match('/[\x00-\x20\x7F\\\\<>"`]/', $value)) {
            return null;
        }

        if ($scheme === null) {
            // A colon before the first slash would make the start of a relative URL read as a scheme.
            if (! ($rules['relative'] ?? false) || str_contains(substr($value, 0, strcspn($value, '/?#')), ':')) {
                return null;
            }

            return $this->secondOpinion($kind, $value);
        }

        if (! in_array($scheme, $rules['schemes'] ?? [], true)) {
            return null;
        }

        if ($scheme === 'http' || $scheme === 'https') {
            // Exactly "scheme://host…": browsers repair other shapes into something else.
            if (! preg_match('/^https?:\/\/[^\/?#\s]+/i', $value)) {
                return null;
            }

            if (isset($rules['hosts'])) {
                $parts = parse_url($value);
                $host = is_array($parts) ? strtolower((string) ($parts['host'] ?? '')) : '';

                if ($host === '' || isset($parts['user']) || isset($parts['pass']) || isset($parts['port'])
                    || ! in_array($host, $this->options->embedHosts, true)) {
                    return null;
                }
            }
        }

        return $this->secondOpinion($kind, $value);
    }

    private function secondOpinion(string $kind, string $url): ?string
    {
        return $this->urlFilter === null ? $url : ($this->urlFilter)($kind, $url);
    }

    private function anchorId(string $raw): ?string
    {
        $prefix = $this->options->anchorIdPrefix;
        $id = trim($raw);

        if ($prefix !== '' && str_starts_with($id, $prefix) && strlen($id) > strlen($prefix)) {
            $id = substr($id, strlen($prefix));
        }

        if (preg_match('/'.($this->anchor['pattern'] ?? '^[A-Za-z_][A-Za-z0-9_:.-]{0,79}$').'/', $id) !== 1) {
            return null;
        }

        if (isset($this->reservedIds[strtolower($id)])) {
            return null;
        }

        return $prefix.$id;
    }
}
