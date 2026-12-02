<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/** Space-separated values of one type, such as the padding shorthand. */
final readonly class ValueList implements Value
{
    /** @param list<Value> $values */
    public function __construct(public array $values)
    {
    }

    public function css(): string
    {
        return implode(' ', array_map(fn (Value $value) => $value->css(), $this->values));
    }
}
