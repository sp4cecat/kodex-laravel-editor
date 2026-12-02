<?php

declare(strict_types=1);

namespace Kodex\Editor\Uploads;

final readonly class InspectedImage
{
    public function __construct(
        public string $mime,
        public string $extension,
        public ?int $width,
        public ?int $height,
    ) {
    }
}
