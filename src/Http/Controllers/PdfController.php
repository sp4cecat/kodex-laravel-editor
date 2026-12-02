<?php

declare(strict_types=1);

namespace Kodex\Editor\Http\Controllers;

use Kodex\Editor\Exceptions\ContentTooLong;
use Kodex\Editor\Pdf\PdfManager;
use Kodex\Editor\Sanitizer\Sanitizer;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpFoundation\Response;
use Throwable;

/**
 * POST {prefix}/pdf — fields "html" and "title". Answers with the PDF file,
 * or 501 and a JSON message when no PDF driver is set up, so the editor can
 * fall back to the browser's print dialog.
 */
final class PdfController
{
    public function __invoke(Request $request, PdfManager $manager, Sanitizer $sanitizer): Response
    {
        $renderer = $manager->renderer();

        if (is_string($renderer)) {
            return response()->json(['message' => $renderer], 501);
        }

        $max = (int) (config('kodex.pdf.max_input_length') ?? config('kodex.sanitizer.max_input_length', 1_000_000));

        $data = $request->validate([
            'html' => ['present', 'nullable', 'string', 'max:'.$max],
            'title' => ['nullable', 'string', 'max:200'],
        ]);

        try {
            // Whatever the browser sent, only what the sanitiser lets through is rendered.
            $html = $sanitizer->sanitize((string) ($data['html'] ?? ''));
        } catch (ContentTooLong) {
            throw ValidationException::withMessages(['html' => ['The document is too long to export.']]);
        }

        $title = trim((string) ($data['title'] ?? '')) ?: 'Document';

        try {
            $pdf = $renderer->render($html, $title);
        } catch (Throwable $e) {
            report($e);

            return response()->json(['message' => 'The PDF could not be generated.'], 500);
        }

        $filename = (Str::slug($title) ?: 'document').'.pdf';

        return response($pdf, 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="'.$filename.'"',
            'Content-Length' => (string) strlen($pdf),
            'X-Content-Type-Options' => 'nosniff',
            'Cache-Control' => 'private, no-store',
        ]);
    }
}
