<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/** aspect-ratio: "a / b". */
final readonly class Ratio implements Value
{
    public function __construct(public float $width, public float $height)
    {
    }

    public static function parse(string $raw, float $max): ?self
    {
        if (! preg_match('/^(\d{1,9}(?:\.\d{1,9})?)\s*\/\s*(\d{1,9}(?:\.\d{1,9})?)$/', trim($raw), $m)) {
            return null;
        }

        $a = (float) $m[1];
        $b = (float) $m[2];

        // Compare the values as they will be written, so a ratio never rounds to "0 / n".
        if (Num::format($a) === '0' || Num::format($b) === '0' || $a > $max || $b > $max) {
            return null;
        }

        return new self($a, $b);
    }

    public function css(): string
    {
        return Num::format($this->width).' / '.Num::format($this->height);
    }
}
