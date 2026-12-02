<?php

declare(strict_types=1);

namespace Kodex\Editor\Http\Controllers;

use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\BinaryFileResponse;
use Symfony\Component\HttpFoundation\Response;

/**
 * Serves the editor's built files (laravel/dist) straight from the package.
 *
 * Nova loads every registered script on every page, so the Nova field registers
 * only a small loader and fetches the editor from here when a form needs it.
 * Serving from the package also means there is no published copy to go stale.
 * The files are public, static JavaScript and CSS: no session, no sign-in.
 */
final class AssetController
{
    private const TYPES = ['js' => 'text/javascript; charset=utf-8', 'css' => 'text/css; charset=utf-8'];

    public function __invoke(Request $request, string $path): Response
    {
        // Only plain relative names of .js and .css files: no dot segments, nothing outside dist.
        if (! preg_match('#^(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_.-]+\.(js|css)$#', $path, $match) || str_contains($path, '..')) {
            abort(404);
        }

        $dist = realpath(__DIR__.'/../../../dist');
        $file = $dist === false ? false : realpath($dist.'/'.$path);

        if ($file === false || ! str_starts_with($file, $dist.DIRECTORY_SEPARATOR) || ! is_file($file)) {
            abort(404);
        }

        $response = new BinaryFileResponse($file, 200, ['Content-Type' => self::TYPES[$match[1]]]);
        $response->setAutoEtag();
        $response->setAutoLastModified();
        // Chunk names carry a content hash, and other files are requested with ?v=<modified time>:
        // both can be cached for good. A bare name is revalidated.
        $versioned = $request->query('v') !== null || preg_match('#-[A-Za-z0-9_-]{8}\.js$#', $path) === 1;
        $response->headers->set('Cache-Control', $versioned ? 'public, max-age=31536000, immutable' : 'public, max-age=300');
        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->isNotModified($request);

        return $response;
    }

    /** URL of a built file, stamped with its modification time. */
    public static function url(string $path): ?string
    {
        $file = __DIR__.'/../../../dist/'.$path;

        if (! is_file($file) || ! app('router')->has('kodex.asset')) {
            return null;
        }

        return route('kodex.asset', ['path' => $path]).'?v='.filemtime($file);
    }
}
