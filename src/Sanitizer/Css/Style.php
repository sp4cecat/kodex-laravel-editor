<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/** An ordered set of validated declarations: the typed model of one style attribute. */
final class Style
{
    /** @var array<string, Value> */
    private array $declarations = [];

    public function set(string $property, Value $value): void
    {
        $this->declarations[$property] = $value;
    }

    public function remove(string $property): void
    {
        unset($this->declarations[$property]);
    }

    public function get(string $property): ?Value
    {
        return $this->declarations[$property] ?? null;
    }

    public function has(string $property): bool
    {
        return isset($this->declarations[$property]);
    }

    /** @param list<string> $properties */
    public function only(array $properties): void
    {
        $this->declarations = array_intersect_key($this->declarations, array_flip($properties));
    }

    public function isEmpty(): bool
    {
        return $this->declarations === [];
    }

    /** @return array<string, Value> */
    public function all(): array
    {
        return $this->declarations;
    }

    public function css(): string
    {
        $parts = [];
        foreach ($this->declarations as $property => $value) {
            $parts[] = $property.': '.$value->css();
        }

        return implode('; ', $parts);
    }
}
