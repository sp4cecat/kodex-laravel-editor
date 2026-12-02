<?php

declare(strict_types=1);

namespace Kodex\Editor\Pdf;

use Dompdf\Dompdf;
use Dompdf\Options;

/** The basic renderer: pure PHP, limited CSS, no web fonts. */
final class DompdfPdfRenderer implements PdfRenderer
{
    /** @param array<string, mixed> $config the "pdf" section of config/kodex.php */
    public function __construct(private DocumentBuilder $documents, private DompdfPreparer $preparer, private array $config)
    {
    }

    public static function installed(): bool
    {
        return class_exists(Dompdf::class);
    }

    public function render(string $html, string $title): string
    {
        $appUrl = rtrim((string) config('app.url'), '/');
        $margins = array_map('floatval', array_pad((array) ($this->config['margins'] ?? []), 4, 16));

        $document = $this->documents->build(
            $this->preparer->prepare($html, $appUrl),
            $title,
            webFonts: false,
            policy: false,
            pageCss: sprintf('@page { margin: %Fmm %Fmm %Fmm %Fmm; }', ...$margins),
        );

        $dompdf = new Dompdf($this->options());
        $dompdf->loadHtml($document, 'UTF-8');
        $dompdf->setPaper((string) ($this->config['format'] ?? 'a4'));
        $dompdf->render();

        return (string) $dompdf->output();
    }

    public function options(): Options
    {
        // An empty folder of our own: with it as the only allowed root and file://
        // not among the protocols, dompdf cannot read anything from the server's disk.
        $jail = storage_path('framework/cache/kodex-dompdf');
        if (! is_dir($jail)) {
            @mkdir($jail, 0700, true);
        }

        $options = new Options();
        $options->setChroot([$jail]);
        $options->setTempDir(sys_get_temp_dir());
        $options->setIsPhpEnabled(false);
        $options->setIsJavascriptEnabled(false);
        $options->setIsHtml5ParserEnabled(true);
        $options->setIsRemoteEnabled(true);
        $options->setAllowedRemoteHosts($this->documents->allowedHosts());
        $options->setAllowedProtocols(['http://', 'https://', 'data://']);
        $options->setDefaultFont('DejaVu Sans');
        $options->setDefaultPaperSize((string) ($this->config['format'] ?? 'a4'));

        return $options;
    }
}
