<?php

declare(strict_types=1);

namespace Kodex\Editor\Pdf;

use Closure;
use Illuminate\Contracts\Container\Container;

/** Picks the PDF renderer named in config/kodex.php. */
final class PdfManager
{
    /** @var array<string, Closure(Container): PdfRenderer> */
    private array $custom = [];

    public function __construct(private Container $container)
    {
    }

    /** Register your own renderer: PdfManager::extend('gotenberg', fn ($app) => new MyRenderer). */
    public function extend(string $driver, Closure $factory): void
    {
        $this->custom[$driver] = $factory;
    }

    public function driver(): ?string
    {
        $driver = config('kodex.pdf.driver');

        return is_string($driver) && $driver !== '' && $driver !== 'null' ? $driver : null;
    }

    /**
     * The configured renderer, or a sentence saying why there is none.
     */
    public function renderer(): PdfRenderer|string
    {
        $driver = $this->driver();
        $config = (array) config('kodex.pdf', []);

        if ($driver === null) {
            return 'Server-side PDF export is not configured. Use the browser\'s print dialog.';
        }

        if (isset($this->custom[$driver])) {
            return ($this->custom[$driver])($this->container);
        }

        if ($driver === 'chrome') {
            return ChromePdfRenderer::installed()
                ? new ChromePdfRenderer($this->container->make(DocumentBuilder::class), $config)
                : 'The "chrome" PDF driver needs spatie/laravel-pdf and chrome-php/chrome. Use the browser\'s print dialog.';
        }

        if ($driver === 'dompdf') {
            return DompdfPdfRenderer::installed()
                ? new DompdfPdfRenderer($this->container->make(DocumentBuilder::class), new DompdfPreparer(), $config)
                : 'The "dompdf" PDF driver needs dompdf/dompdf. Use the browser\'s print dialog.';
        }

        return "Unknown PDF driver [{$driver}]. Use the browser's print dialog.";
    }
}
