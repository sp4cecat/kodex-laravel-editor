<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

use Kodex\Editor\Sanitizer\Css\Num;

/**
 * A non-destructive crop: four fractions of the natural size (left, top,
 * width, height of the visible rectangle), and the styles that follow from it.
 */
final readonly class Crop
{
    private function __construct(
        public float $x,
        public float $y,
        public float $w,
        public float $h,
        private int $fractionDecimals,
    ) {
    }

    public static function parse(string $raw, float $minSize = 0.01, int $fractionDecimals = 6): ?self
    {
        $parts = preg_split('/\s+/', trim($raw)) ?: [];
        if (count($parts) !== 4) {
            return null;
        }

        $numbers = [];
        foreach ($parts as $part) {
            if (! preg_match('/^(?:[01](?:\.\d{1,12})?|\.\d{1,12})$/', $part)) {
                return null;
            }
            $numbers[] = round((float) $part, $fractionDecimals);
        }

        [$x, $y, $w, $h] = $numbers;
        $slack = 1e-6;

        if ($x < 0 || $y < 0 || $w < $minSize || $h < $minSize || $x + $w > 1 + $slack || $y + $h > 1 + $slack) {
            return null;
        }

        return new self($x, $y, $w, $h, $fractionDecimals);
    }

    /** The attribute value, rebuilt from the parsed numbers. */
    public function attribute(): string
    {
        return implode(' ', array_map(fn (float $n) => Num::format($n, $this->fractionDecimals), [$this->x, $this->y, $this->w, $this->h]));
    }

    /** aspect-ratio of the wrapper for an image of natural size $width × $height. */
    public function aspectRatio(int $width, int $height): string
    {
        return Num::format($this->w * $width).' / '.Num::format($this->h * $height);
    }

    /**
     * Styles of the img inside the wrapper. Percentage margins resolve against
     * the wrapper's width, hence the width term in margin-top.
     *
     * @return array<string, string>
     */
    public function imageStyle(int $width, int $height): array
    {
        return [
            'width' => Num::format(100 / $this->w).'%',
            'margin-left' => Num::format(-($this->x / $this->w * 100)).'%',
            'margin-top' => Num::format(-($this->y * $height / ($this->w * $width) * 100)).'%',
        ];
    }
}
