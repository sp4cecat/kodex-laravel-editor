<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

use InvalidArgumentException;

/**
 * Read-only view of resources/schema-manifest.json with references resolved:
 * named types, style groups and sameAs are expanded once, so the rest of the
 * sanitiser only ever sees complete definitions.
 */
final class Manifest
{
    /** @var array<string, array{variants: list<array<string, mixed>>, otherwise: string}> */
    private array $elements = [];

    /** @var array<string, mixed> */
    private array $data;

    /** @param array<string, mixed> $data */
    public function __construct(array $data)
    {
        $this->data = $data;

        foreach ($data['elements'] ?? [] as $name => $definition) {
            if (isset($definition['sameAs'])) {
                $definition = $data['elements'][$definition['sameAs']]
                    ?? throw new InvalidArgumentException("Kodex manifest: unknown element [{$definition['sameAs']}] in sameAs.");
            }

            $variants = isset($definition['variants']) ? $definition['variants'] : [$definition];

            $this->elements[$name] = [
                'variants' => array_values(array_map(fn (array $variant) => $this->resolveVariant($variant, $name), $variants)),
                'otherwise' => $definition['otherwise'] ?? 'drop',
            ];
        }
    }

    public static function default(): self
    {
        static $default;

        return $default ??= self::fromFile(dirname(__DIR__, 2).'/resources/schema-manifest.json');
    }

    public static function fromFile(string $path): self
    {
        $json = @file_get_contents($path);
        if ($json === false) {
            throw new InvalidArgumentException("Kodex manifest not found at [{$path}].");
        }

        return new self(json_decode($json, true, 64, JSON_THROW_ON_ERROR));
    }

    public function hasElement(string $name): bool
    {
        return isset($this->elements[$name]);
    }

    /** @return list<string> */
    public function elementNames(): array
    {
        return array_keys($this->elements);
    }

    /** @return list<array<string, mixed>> */
    public function variants(string $element): array
    {
        return $this->elements[$element]['variants'] ?? [];
    }

    public function otherwise(string $element): string
    {
        return $this->elements[$element]['otherwise'] ?? 'drop';
    }

    public function shouldUnwrap(string $element): bool
    {
        return in_array($element, $this->data['unwrap'] ?? [], true);
    }

    public function renameOf(string $element): ?string
    {
        return $this->data['rename'][$element] ?? null;
    }

    public function maxDepth(): int
    {
        return (int) ($this->data['limits']['maxDepth'] ?? 200);
    }

    /** @return list<string> */
    public function forbiddenInStyleValues(): array
    {
        return array_map('strtolower', $this->data['forbiddenInStyleValues'] ?? []);
    }

    /** @return array<string, float> */
    public function units(): array
    {
        return array_map('floatval', $this->data['units'] ?? ['px' => 1]);
    }

    /** @return array<string, mixed> */
    public function section(string $name): array
    {
        return $this->data[$name] ?? [];
    }

    /** Types of the styles the crop rule writes, resolved. @return array<string, array<string, mixed>> */
    public function cropStyles(string $part): array
    {
        return array_map(fn ($type) => $this->resolveType($type), $this->data['crop'][$part] ?? []);
    }

    /**
     * Every attribute name an element may carry in any variant ("style" included).
     * This is the allow-list handed to symfony/html-sanitizer.
     *
     * @return list<string>
     */
    public function attributeNames(string $element): array
    {
        $names = [];
        foreach ($this->variants($element) as $variant) {
            foreach (array_keys($variant['attributes']) as $name) {
                $names[$name] = true;
            }
            if ($variant['style'] !== [] || $variant['forceStyle'] !== []) {
                $names['style'] = true;
            }
        }

        if ($element === 'img' || $element === $this->cropWrapperElement()) {
            $names['style'] = true;
        }

        return array_keys($names);
    }

    public function cropWrapperElement(): string
    {
        return explode('.', (string) ($this->data['crop']['wrapper'] ?? 'span.kodex-crop'))[0];
    }

    public function cropWrapperClass(): string
    {
        return explode('.', (string) ($this->data['crop']['wrapper'] ?? 'span.kodex-crop'))[1] ?? 'kodex-crop';
    }

    /**
     * @param  array<string, mixed>  $variant
     * @return array<string, mixed>
     */
    private function resolveVariant(array $variant, string $element): array
    {
        $style = $variant['style'] ?? [];
        if (is_string($style)) {
            $style = $this->data['styleGroups'][$style]
                ?? throw new InvalidArgumentException("Kodex manifest: unknown style group [{$style}] on <{$element}>.");
        }

        return [
            'name' => $variant['name'] ?? $element,
            'match' => $variant['match'] ?? [],
            'parent' => array_map(fn (string $path) => $this->parsePath($path), $variant['parent'] ?? []),
            'attributes' => array_map(fn ($type) => $this->resolveType($type), $variant['attributes'] ?? []),
            'required' => $variant['required'] ?? [],
            'onInvalid' => $variant['onInvalid'] ?? 'drop',
            'set' => $variant['set'] ?? [],
            'style' => array_map(fn ($type) => $this->resolveType($type), $style),
            'forceStyle' => $variant['forceStyle'] ?? [],
            'derive' => $variant['derive'] ?? [],
            'content' => $variant['content'] ?? 'children',
            'requiresChild' => $variant['requiresChild'] ?? null,
            'unwrapIfBare' => (bool) ($variant['unwrapIfBare'] ?? false),
        ];
    }

    /**
     * @param  string|array<string, mixed>  $type
     * @return array<string, mixed>
     */
    private function resolveType(string|array $type): array
    {
        if (is_string($type)) {
            $type = $this->data['types'][$type]
                ?? throw new InvalidArgumentException("Kodex manifest: unknown type [{$type}].");
        }

        if (isset($type['of'])) {
            $type['of'] = ($type['type'] ?? '') === 'anyOf'
                ? array_map(fn ($inner) => $this->resolveType($inner), $type['of'])
                : $this->resolveType($type['of']);
        }

        return $type;
    }

    /**
     * "figure > a > span.kodex-crop" → steps from the outermost ancestor to the parent.
     *
     * @return list<array{name: string, class: ?string, attribute: ?string, value: ?string}>
     */
    private function parsePath(string $path): array
    {
        return array_map(function (string $step) use ($path) {
            if (! preg_match('/^([a-z][a-z0-9]*)(?:\.([A-Za-z0-9_-]+))?(?:\[([a-z-]+)=([A-Za-z0-9_-]+)\])?$/', trim($step), $m)) {
                throw new InvalidArgumentException("Kodex manifest: cannot read parent path [{$path}].");
            }

            return [
                'name' => $m[1],
                'class' => ($m[2] ?? '') !== '' ? $m[2] : null,
                'attribute' => ($m[3] ?? '') !== '' ? $m[3] : null,
                'value' => ($m[4] ?? '') !== '' ? $m[4] : null,
            ];
        }, explode('>', $path));
    }
}
