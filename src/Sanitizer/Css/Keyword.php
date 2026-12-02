<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/** One of a fixed list of words. The name always comes from the manifest, not from the input. */
final readonly class Keyword implements Value
{
    public function __construct(public string $name)
    {
    }

    public function css(): string
    {
        return $this->name;
    }
}
