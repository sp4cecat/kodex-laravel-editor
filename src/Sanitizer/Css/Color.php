<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/**
 * #rgb, #rrggbb, #rrggbbaa, rgb(r, g, b) or rgba(r, g, b, a). The notation is
 * kept (the editor writes hex, browsers re-serialise as rgb()), the spelling is
 * rebuilt from the parsed channels.
 */
final readonly class Color implements Value
{
    private function __construct(
        public string $notation,
        public string $hex,
        public int $red,
        public int $green,
        public int $blue,
        public ?float $alpha,
    ) {
    }

    public static function parse(string $raw): ?self
    {
        $raw = strtolower(trim($raw));

        if (preg_match('/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/', $raw, $m)) {
            $hex = $m[1];
            $full = strlen($hex) === 3 ? $hex[0].$hex[0].$hex[1].$hex[1].$hex[2].$hex[2] : $hex;

            return new self(
                'hex',
                $hex,
                (int) hexdec(substr($full, 0, 2)),
                (int) hexdec(substr($full, 2, 2)),
                (int) hexdec(substr($full, 4, 2)),
                strlen($full) === 8 ? hexdec(substr($full, 6, 2)) / 255 : null,
            );
        }

        if (preg_match('/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/', $raw, $m)) {
            return self::channels('rgb', (int) $m[1], (int) $m[2], (int) $m[3], null);
        }

        if (preg_match('/^rgba\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d(?:\.\d{1,6})?|\.\d{1,6})\s*\)$/', $raw, $m)) {
            return self::channels('rgba', (int) $m[1], (int) $m[2], (int) $m[3], (float) $m[4]);
        }

        return null;
    }

    private static function channels(string $notation, int $r, int $g, int $b, ?float $alpha): ?self
    {
        if ($r > 255 || $g > 255 || $b > 255 || ($alpha !== null && $alpha > 1)) {
            return null;
        }

        return new self($notation, '', $r, $g, $b, $alpha);
    }

    public function css(): string
    {
        return match ($this->notation) {
            'hex' => '#'.$this->hex,
            'rgb' => sprintf('rgb(%d, %d, %d)', $this->red, $this->green, $this->blue),
            default => sprintf('rgba(%d, %d, %d, %s)', $this->red, $this->green, $this->blue, Num::format((float) $this->alpha)),
        };
    }
}
