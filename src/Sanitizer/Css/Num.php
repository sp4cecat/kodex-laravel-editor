<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/** Number formatting shared by every value type: at most four decimals, no trailing zeros, no "-0". */
final class Num
{
    public const PATTERN = '[+-]?(?:\d{1,9}(?:\.\d{0,9})?|\.\d{1,9})';

    public static function format(float $number, int $decimals = 4): string
    {
        $text = number_format($number, $decimals, '.', '');
        if (str_contains($text, '.')) {
            $text = rtrim(rtrim($text, '0'), '.');
        }

        return $text === '-0' || $text === '' ? '0' : $text;
    }

    public static function clamp(float $number, ?float $min, ?float $max): float
    {
        if ($min !== null && $number < $min) {
            return $min;
        }
        if ($max !== null && $number > $max) {
            return $max;
        }

        return $number;
    }
}
