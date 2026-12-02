<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

use Kodex\Editor\Sanitizer\Css\Border;
use Kodex\Editor\Sanitizer\Css\Color;
use Kodex\Editor\Sanitizer\Css\FontFamily;
use Kodex\Editor\Sanitizer\Css\Keyword;
use Kodex\Editor\Sanitizer\Css\Length;
use Kodex\Editor\Sanitizer\Css\Num;
use Kodex\Editor\Sanitizer\Css\Number;
use Kodex\Editor\Sanitizer\Css\Ratio;
use Kodex\Editor\Sanitizer\Css\Style;
use Kodex\Editor\Sanitizer\Css\StyleParser;
use Kodex\Editor\Sanitizer\Css\Value;
use Kodex\Editor\Sanitizer\Css\ValueList;

/**
 * Turns raw CSS text into typed values according to the manifest's types.
 * A value is accepted only when the whole of it matches; anything else is null.
 */
final class ValueParser
{
    private StyleParser $styleParser;

    /** @var array<string, float> */
    private array $units;

    /** @var array<string, mixed> */
    private array $fontFamily;

    public function __construct(Manifest $manifest)
    {
        $this->styleParser = new StyleParser($manifest->forbiddenInStyleValues());
        $this->units = $manifest->units();
        $this->fontFamily = $manifest->section('fontFamily');
    }

    /**
     * Parse a style attribute, keeping the declarations whose property is in
     * $types and whose value is valid for it. Later declarations win.
     *
     * @param  array<string, array<string, mixed>>  $types
     */
    public function style(string $raw, array $types): Style
    {
        $style = new Style();

        foreach ($this->styleParser->declarations($raw) as [$property, $value]) {
            if (! isset($types[$property])) {
                continue;
            }

            $parsed = $this->parse($types[$property], $value);
            if ($parsed !== null) {
                $style->set($property, $parsed);
            }
        }

        return $style;
    }

    /** @return list<array{0: string, 1: string}> */
    public function declarations(string $raw): array
    {
        return $this->styleParser->declarations($raw);
    }

    /** @param array<string, mixed> $type */
    public function parse(array $type, string $raw): ?Value
    {
        $raw = trim($raw);
        if ($raw === '' || $this->styleParser->isForbidden($raw)) {
            return null;
        }

        return match ($type['type'] ?? '') {
            'enum' => $this->enum($type, $raw),
            'color' => Color::parse($raw),
            'length' => $this->length($type, $raw),
            'number' => $this->number($type, $raw),
            'ratio' => Ratio::parse($raw, (float) ($type['max'] ?? 100000)),
            'border' => $this->border($type, $raw),
            'list' => $this->list($type, $raw),
            'fontFamily' => $this->fontFamily($raw),
            'anyOf' => $this->anyOf($type, $raw),
            default => null,
        };
    }

    /** @param array<string, mixed> $type */
    private function enum(array $type, string $raw): ?Keyword
    {
        $needle = strtolower(preg_replace('/\s+/', ' ', $raw) ?? '');
        foreach ($type['values'] ?? [] as $value) {
            if (strtolower((string) $value) === $needle) {
                return new Keyword((string) $value);
            }
        }

        return null;
    }

    /** @param array<string, mixed> $type */
    private function length(array $type, string $raw): ?Length
    {
        $length = Length::parse($raw);
        if ($length === null) {
            return null;
        }

        $units = $type['units'] ?? [];
        $unit = $length->unit;

        // A bare zero has no unit of its own: write it in the type's first unit.
        if ($length->number === 0.0 && ! in_array($unit, $units, true)) {
            $unit = $units[0] ?? 'px';
        }

        if (! in_array($unit, $units, true)) {
            return null;
        }

        if ($unit === '%') {
            $number = Num::clamp($length->number, self::bound($type, 'minPercent'), self::bound($type, 'maxPercent'));
        } else {
            $pixels = $this->units[$unit] ?? 1.0;
            $min = self::bound($type, 'min');
            $max = self::bound($type, 'max');
            $number = Num::clamp($length->number, $min === null ? null : $min / $pixels, $max === null ? null : $max / $pixels);
        }

        return new Length($number, $unit);
    }

    /** @param array<string, mixed> $type */
    private function number(array $type, string $raw): ?Number
    {
        if (! preg_match('/^'.Num::PATTERN.'$/', $raw)) {
            return null;
        }

        return new Number(Num::clamp((float) $raw, self::bound($type, 'min'), self::bound($type, 'max')));
    }

    /** @param array<string, mixed> $type */
    private function border(array $type, string $raw): ?Border
    {
        $parts = preg_split('/\s+/', $raw, 3);
        if ($parts === false || count($parts) !== 3) {
            return null;
        }

        $width = Length::parse($parts[0]);
        $style = $this->enum(['values' => $type['styles'] ?? []], $parts[1]);
        $color = Color::parse($parts[2]);

        if ($width === null || $width->unit !== 'px' || $style === null || $color === null) {
            return null;
        }

        return new Border(
            new Length(Num::clamp($width->number, self::bound($type, 'minWidth'), self::bound($type, 'maxWidth')), 'px'),
            $style,
            $color,
        );
    }

    /** @param array<string, mixed> $type */
    private function list(array $type, string $raw): ?ValueList
    {
        $parts = preg_split('/\s+/', $raw) ?: [];
        if (count($parts) < (int) ($type['minItems'] ?? 1) || count($parts) > (int) ($type['maxItems'] ?? 4)) {
            return null;
        }

        $values = [];
        foreach ($parts as $part) {
            $value = $this->parse($type['of'], $part);
            if ($value === null) {
                return null;
            }
            $values[] = $value;
        }

        return new ValueList($values);
    }

    private function fontFamily(string $raw): ?FontFamily
    {
        $rules = $this->fontFamily;

        if (strlen($raw) > (int) ($rules['maxLength'] ?? 300) || preg_match('/[;\\\\(){}<>@!]/', $raw)) {
            return null;
        }

        $pattern = '/'.($rules['namePattern'] ?? '^[\p{L}\p{N} _-]{1,64}$').'/u';
        $names = [];

        foreach (explode(',', $raw) as $part) {
            $part = trim($part);
            $quote = $part[0] ?? '';

            if ($quote === '"' || $quote === "'") {
                // A quoted name is closed by the same quote and contains no other quote.
                if (strlen($part) < 2 || ! str_ends_with($part, $quote)) {
                    return null;
                }
                $part = trim(substr($part, 1, -1));
            }

            if ($part === '') {
                continue;
            }

            if (preg_match($pattern, $part) !== 1) {
                return null;
            }

            $names[] = preg_replace('/\s+/', ' ', $part) ?? $part;
        }

        if ($names === [] || count($names) > (int) ($rules['maxNames'] ?? 10)) {
            return null;
        }

        return new FontFamily(
            $names,
            array_map('strtolower', $rules['generic'] ?? []),
            '/'.($rules['unquotedPattern'] ?? '^[A-Za-z][A-Za-z0-9-]*$').'/',
        );
    }

    /** @param array<string, mixed> $type */
    private function anyOf(array $type, string $raw): ?Value
    {
        foreach ($type['of'] ?? [] as $inner) {
            $value = $this->parse($inner, $raw);
            if ($value !== null) {
                return $value;
            }
        }

        return null;
    }

    /** @param array<string, mixed> $type */
    private static function bound(array $type, string $key): ?float
    {
        return isset($type[$key]) ? (float) $type[$key] : null;
    }
}
