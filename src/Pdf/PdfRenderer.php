<?php

declare(strict_types=1);

namespace Kodex\Editor\Pdf;

/** Turns sanitised content into the bytes of a PDF file. */
interface PdfRenderer
{
    /** @param string $html content that has already been through the sanitiser */
    public function render(string $html, string $title): string;
}
