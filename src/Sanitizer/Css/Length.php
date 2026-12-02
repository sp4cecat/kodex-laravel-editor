<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

final readonly class Length implements Value
{
    public const UNITS = ['px', 'pt', 'pc', 'in', 'cm', 'mm', 'rem', 'em', '%'];

    public function __construct(public float $number, public string $unit)
    {
    }

    /** Reads "12px", "-1.5em", "40%" or a unitless zero. */
    public static function parse(string $raw): ?self
    {
        $raw = strtolower(trim($raw));

        if (preg_match('/^[+-]?0+(?:\.0*)?$/', $raw)) {
            return new self(0.0, 'px');
        }

        if (! preg_match('/^('.Num::PATTERN.')(px|pt|pc|in|cm|mm|rem|em|%)$/', $raw, $m)) {
            return null;
        }

        return new self((float) $m[1], $m[2]);
    }

    public function css(): string
    {
        return Num::format($this->number).$this->unit;
    }
}
