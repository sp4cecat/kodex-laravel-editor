<?php

declare(strict_types=1);

use Kodex\Editor\Sanitizer\Sanitizer;

if (! function_exists('kodex_sanitize')) {
    /**
     * Reduce HTML to the Kodex content format using the application's settings.
     *
     * @throws \Kodex\Editor\Exceptions\ContentTooLong
     */
    function kodex_sanitize(?string $html): string
    {
        return app(Sanitizer::class)->sanitize($html);
    }
}
