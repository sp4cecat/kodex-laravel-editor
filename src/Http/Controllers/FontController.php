<?php

declare(strict_types=1);

namespace Kodex\Editor\Http\Controllers;

use Kodex\Editor\Fonts\FontCatalogue;
use Illuminate\Http\JsonResponse;
use Throwable;

/** GET {prefix}/fonts — [{ "family": "...", "category": "...", "variants": ["400", "400i", …] }, …] */
final class FontController
{
    public function __invoke(FontCatalogue $catalogue): JsonResponse
    {
        if (! $catalogue->available()) {
            return response()->json([]);
        }

        try {
            $families = $catalogue->fetch();
        } catch (Throwable $e) {
            report($e);

            return response()->json(['message' => 'The font list could not be loaded from the provider.'], 502);
        }

        return response()->json($families)->header('Cache-Control', 'private, max-age=3600');
    }
}
