<?php

declare(strict_types=1);

namespace Kodex\Editor\Pdf;

use Spatie\LaravelPdf\Drivers\ChromeDriver;
use Spatie\LaravelPdf\PdfOptions;

/**
 * spatie/laravel-pdf's Chrome driver with the page locked down before any
 * content is loaded: script execution is switched off in the browser, and
 * name resolution is limited to the allowed hosts. The document's own Content
 * Security Policy (see DocumentBuilder) is the second layer of the same rules.
 */
final class LockedChromeDriver extends ChromeDriver
{
    /**
     * @param  array<string, mixed>  $config  the "chrome" options of spatie/laravel-pdf
     * @param  list<string>  $allowedHosts
     */
    public function __construct(array $config, private array $allowedHosts)
    {
        parent::__construct($config);
    }

    public function generatePdf(string $html, ?string $headerHtml, ?string $footerHtml, PdfOptions $options): string
    {
        $browser = $this->createBrowser();

        try {
            $page = $browser->createPage();
            $page->setScriptExecution(false)->await();
            $page->setHtml($html, (int) ($this->config['timeout'] ?? 30000));

            return $page->pdf($this->buildPdfOptions(null, null, $options))
                ->getRawBinary($this->config['operation_timeout'] ?? null);
        } finally {
            $browser->close();
        }
    }

    public function savePdf(string $html, ?string $headerHtml, ?string $footerHtml, PdfOptions $options, string $path): void
    {
        file_put_contents($path, $this->generatePdf($html, $headerHtml, $footerHtml, $options));
    }

    protected function buildBrowserOptions(): array
    {
        $options = parent::buildBrowserOptions();

        // Every host name except the allowed ones fails to resolve. IP-literal URLs
        // do not go through the resolver; the document's CSP covers those.
        $rules = 'MAP * ~NOTFOUND';
        foreach ($this->allowedHosts as $host) {
            if (preg_match('/^[a-z0-9.-]+$/', $host)) {
                $rules .= ', EXCLUDE '.$host;
            }
        }

        $options['customFlags'] = [
            ...($options['customFlags'] ?? []),
            '--host-resolver-rules='.$rules,
            '--disable-extensions',
            '--disable-background-networking',
            '--disable-sync',
            '--no-first-run',
        ];

        return $options;
    }
}
