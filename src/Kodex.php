<?php

declare(strict_types=1);

namespace Kodex\Editor;

use Kodex\Editor\Fonts\FontCatalogue;
use Kodex\Editor\Pdf\PdfManager;
use Kodex\Editor\Uploads\UploadPolicy;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Vite;

/**
 * Builds the configuration object the editor receives in the browser. The
 * Filament field and Inertia pages both get it from here, so they agree.
 *
 *     return Inertia::render('Posts/Edit', ['post' => $post, 'kodex' => Kodex::config()]);
 */
final class Kodex
{
    public const PACKAGE = 'sp4cecat/kodex-laravel-editor';

    /** Editor options that pass straight through from config/kodex.php "editor" and from overrides. */
    private const OPTION_KEYS = [
        'toolbar', 'menubar', 'statusbar', 'mode', 'contentCss', 'bodyClass', 'height', 'minHeight', 'maxHeight',
        'placeholder', 'collapsedSelectionScope', 'fontSizeUnit', 'theme', 'strings', 'lang', 'dir', 'embedHosts',
        'pdfUrl', 'documentTitle',
    ];

    /**
     * @param  array<string, mixed>  $overrides  editor options ("toolbar", "height", …) and "upload" settings
     *                                           ("disk", "directory", "maxSize" in KB, "accept"; or false for no uploads)
     * @return array<string, mixed>
     */
    public static function config(array $overrides = []): array
    {
        $defaults = array_filter((array) config('kodex.editor', []), fn ($value) => $value !== null && $value !== []);

        $config = array_intersect_key($defaults, array_flip(self::OPTION_KEYS));
        $config['contentCss'] = self::contentCss();
        $config['bodyClass'] = (string) config('kodex.body_class', '');
        $config['embedHosts'] = array_values((array) config('kodex.sanitizer.embed_hosts', []));
        $config['pdfUrl'] = app(PdfManager::class)->driver() !== null ? self::routeUrl('kodex.pdf.store') : null;

        // Options the editor does not know about pass through too (the escape hatch),
        // except the keys this method builds itself.
        foreach ($overrides as $key => $value) {
            if (! in_array($key, ['upload', 'fontCatalogueUrl', 'fontProvider', 'chunks'], true)) {
                $config[$key] = $key === 'contentCss' ? array_map(self::resolveStylesheet(...), (array) $value) : $value;
            }
        }

        $config['upload'] = self::upload($overrides['upload'] ?? []);

        $fonts = app(FontCatalogue::class);
        $config['fontProvider'] = $fonts->available() ? $fonts->provider() : null;
        $config['fontCatalogueUrl'] = $fonts->available() ? self::routeUrl('kodex.fonts.index') : null;
        $config['chunks'] = self::chunks();

        return $config;
    }

    /**
     * The site's stylesheets from config, as URLs.
     *
     * @return list<string>
     */
    public static function contentCss(): array
    {
        return array_values(array_map(self::resolveStylesheet(...), (array) config('kodex.content_css', [])));
    }

    /** A URL stays as it is; anything else is a Vite entry point. */
    public static function resolveStylesheet(string $entry): string
    {
        if (preg_match('#^(https?:)?//#i', $entry) || str_starts_with($entry, '/')) {
            return $entry;
        }

        return Vite::asset($entry);
    }

    /**
     * @param  array<string, mixed>|false  $settings
     * @return array{url: string, policy: string, maxSize: int, accept: list<string>}|null
     */
    private static function upload(array|false $settings): ?array
    {
        $url = self::routeUrl('kodex.uploads.store');

        if ($settings === false || $url === null) {
            return null;
        }

        $policy = UploadPolicy::issue(
            $settings['disk'] ?? null,
            $settings['directory'] ?? null,
            isset($settings['maxSize']) ? (int) $settings['maxSize'] : null,
            isset($settings['accept']) ? (array) $settings['accept'] : null,
        );
        $issued = UploadPolicy::verify($policy);

        return [
            'url' => $url,
            'policy' => $policy,
            'maxSize' => $issued->maxKb * 1024,
            'accept' => $issued->mimes,
        ];
    }

    /**
     * URLs of the Word import/export scripts, loaded only when used. Filament
     * serves them from its asset folder; otherwise they are looked for in
     * public/vendor/kodex (php artisan vendor:publish --tag=kodex-assets).
     *
     * @return array{docxImport: ?string, docxExport: ?string}
     */
    private static function chunks(): array
    {
        $chunks = ['docxImport' => null, 'docxExport' => null];

        foreach (['docxImport' => 'docx-import', 'docxExport' => 'docx-export'] as $key => $file) {
            if (class_exists(\Filament\Support\Facades\FilamentAsset::class)) {
                try {
                    $chunks[$key] = \Filament\Support\Facades\FilamentAsset::getScriptSrc('kodex-'.$file, self::PACKAGE);

                    continue;
                } catch (\Throwable) {
                    // Not registered with Filament (for example the assets were never published): fall through.
                }
            }

            if (is_file($published = public_path("vendor/kodex/{$file}.js"))) {
                $chunks[$key] = asset("vendor/kodex/{$file}.js").'?v='.filemtime($published);
            }
        }

        return $chunks;
    }

    private static function routeUrl(string $name): ?string
    {
        return Route::has($name) ? route($name) : null;
    }
}
