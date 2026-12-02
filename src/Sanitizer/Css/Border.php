<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/** "<width>px <style> <colour>". */
final readonly class Border implements Value
{
    public function __construct(public Length $width, public Keyword $style, public Color $color)
    {
    }

    public function css(): string
    {
        return $this->width->css().' '.$this->style->css().' '.$this->color->css();
    }
}
