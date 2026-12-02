<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

final readonly class Number implements Value
{
    public function __construct(public float $value)
    {
    }

    public function css(): string
    {
        return Num::format($this->value);
    }
}
