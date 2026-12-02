<?php

declare(strict_types=1);

namespace Kodex\Editor\Pdf;

use Spatie\LaravelPdf\Facades\Pdf;

/** The faithful renderer: headless Chrome through spatie/laravel-pdf and chrome-php/chrome. */
final class ChromePdfRenderer implements PdfRenderer
{
    /** @param array<string, mixed> $config the "pdf" section of config/kodex.php */
    public function __construct(private DocumentBuilder $documents, private array $config)
    {
    }

    public static function installed(): bool
    {
        return class_exists(Pdf::class) && class_exists(\HeadlessChromium\BrowserFactory::class);
    }

    public function render(string $html, string $title): string
    {
        $margins = array_map('floatval', array_pad((array) ($this->config['margins'] ?? []), 4, 16));

        return Pdf::html($this->documents->build($html, $title))
            ->setDriver(new LockedChromeDriver($this->driverConfig(), $this->documents->allowedHosts()))
            ->format((string) ($this->config['format'] ?? 'a4'))
            ->margins($margins[0], $margins[1], $margins[2], $margins[3])
            ->generatePdfContent();
    }

    /**
     * The spatie/laravel-pdf chrome options, with ours laid over them. An empty
     * value (KODEX_CHROME_BINARY= in .env) is "not set": Chrome is then looked for.
     *
     * @return array<string, mixed>
     */
    public function driverConfig(): array
    {
        $chrome = (array) ($this->config['chrome'] ?? []);

        return array_filter([
            'chrome_binary' => $chrome['binary'] ?? null,
            'no_sandbox' => (bool) ($chrome['no_sandbox'] ?? false) ?: null,
            'timeout' => $chrome['timeout'] ?? null,
        ], fn ($value) => $value !== null && $value !== '') + (array) config('laravel-pdf.chrome', []);
    }
}
