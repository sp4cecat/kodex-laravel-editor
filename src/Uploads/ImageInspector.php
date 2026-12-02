<?php

declare(strict_types=1);

namespace Kodex\Editor\Uploads;

/**
 * Decides whether a file is one of the accepted image types by looking at its
 * bytes. The name and the type the browser claimed are never consulted.
 */
final class ImageInspector
{
    private const IMAGE_CONSTANTS = [
        'image/jpeg' => IMAGETYPE_JPEG,
        'image/png' => IMAGETYPE_PNG,
        'image/gif' => IMAGETYPE_GIF,
        'image/webp' => IMAGETYPE_WEBP,
        'image/avif' => 19, // IMAGETYPE_AVIF
    ];

    /**
     * Text that has no business inside an image but turns a file into something
     * else when a server or browser is talked into reading it differently.
     * Each is long enough not to occur by chance in compressed image data.
     */
    private const MARKUP = ['<?php', '<script', '<html', '<!doctype', '<iframe', '<svg ', '<svg>', '<body', '<object', '<embed '];

    /**
     * @param  list<string>  $allowedMimes
     * @return InspectedImage|string the image, or the reason it was refused
     */
    public function inspect(string $path, array $allowedMimes, int $maxDimension): InspectedImage|string
    {
        $mime = @(new \finfo(FILEINFO_MIME_TYPE))->file($path);

        if (! is_string($mime) || ! isset(UploadPolicy::IMAGE_TYPES[$mime]) || ! in_array($mime, $allowedMimes, true)) {
            return 'The file is not an accepted image type.';
        }

        $info = @getimagesize($path);

        if (! is_array($info) || ($info[2] ?? null) !== self::IMAGE_CONSTANTS[$mime]) {
            return 'The file is not a valid image.';
        }

        $width = (int) $info[0];
        $height = (int) $info[1];

        // Some PHP builds recognise AVIF but cannot read its size.
        $sizeKnown = $width > 0 && $height > 0;
        if (! $sizeKnown && $mime !== 'image/avif') {
            return 'The file is not a valid image.';
        }

        if ($sizeKnown && ($width > $maxDimension || $height > $maxDimension)) {
            return "The image is larger than {$maxDimension} pixels on one side.";
        }

        if ($this->containsMarkup($path)) {
            return 'The file contains markup or code and was refused.';
        }

        return new InspectedImage($mime, UploadPolicy::IMAGE_TYPES[$mime], $sizeKnown ? $width : null, $sizeKnown ? $height : null);
    }

    private function containsMarkup(string $path): bool
    {
        $handle = @fopen($path, 'rb');
        if ($handle === false) {
            return true;
        }

        $carry = '';
        try {
            while (! feof($handle)) {
                $chunk = fread($handle, 1 << 20);
                if ($chunk === false) {
                    return true;
                }

                $window = strtolower($carry.$chunk);
                foreach (self::MARKUP as $needle) {
                    if (str_contains($window, $needle)) {
                        return true;
                    }
                }

                // Keep the tail so a needle split across two chunks is still found.
                $carry = substr($chunk, -16);
            }
        } finally {
            fclose($handle);
        }

        return false;
    }
}
