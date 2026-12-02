<?php

declare(strict_types=1);

namespace Kodex\Editor\Pdf;

use Kodex\Editor\Fonts\FontCatalogue;
use Kodex\Editor\Kodex;
use Kodex\Editor\Rendering\ContentStyles;
use Illuminate\Support\HtmlString;

/**
 * Wraps content in the full HTML document the PDF is printed from: the site's
 * stylesheets, the Kodex content stylesheet, web fonts, and a Content Security
 * Policy that turns scripts off and limits what the renderer may fetch.
 */
final class DocumentBuilder
{
    public function __construct(private ContentStyles $styles, private FontCatalogue $fonts)
    {
    }

    /**
     * @param  string  $html  sanitised content
     * @param  bool  $webFonts  link the web fonts the content uses
     * @param  bool  $policy  add the Content Security Policy and <base> (for browser-based renderers)
     * @param  string  $pageCss  CSS written by the renderer itself, such as an @page rule
     */
    public function build(string $html, string $title, bool $webFonts = true, bool $policy = true, string $pageCss = ''): string
    {
        $tags = [];
        if ($webFonts) {
            foreach ($this->styles->fontStylesheets($html) as $url) {
                $tags[] = '<link rel="stylesheet" href="'.e($url).'">';
            }
        }
        $tags[] = '<style>'.$this->styles->contentCss().'</style>';

        return view('kodex::document', [
            'html' => $html,
            'title' => $title,
            'lang' => str_replace('_', '-', (string) config('app.locale', 'en')),
            'csp' => $policy ? $this->contentSecurityPolicy() : '',
            'base' => $policy ? rtrim((string) config('app.url'), '/').'/' : '',
            'stylesheets' => array_map(fn (string $url) => $this->absolute($url), Kodex::contentCss()),
            'styles' => new HtmlString(implode("\n", $tags)),
            'bodyClass' => (string) config('kodex.body_class', ''),
            'pageCss' => new HtmlString($pageCss),
        ])->render();
    }

    /**
     * Origins the renderer may load from: the application itself, wherever its
     * stylesheets live, the font provider, and the hosts listed in config.
     *
     * @return list<string> for example ["http://localhost:8000", "https://fonts.bunny.net"]
     */
    public function allowedOrigins(): array
    {
        $origins = [];

        foreach ([(string) config('app.url'), ...array_map(fn ($url) => $this->absolute($url), Kodex::contentCss())] as $url) {
            if (($origin = self::origin($url)) !== null) {
                $origins[$origin] = true;
            }
        }

        foreach ($this->fonts->hosts() as $host) {
            $origins['https://'.$host] = true;
        }

        foreach ((array) config('kodex.pdf.allowed_hosts', []) as $entry) {
            $entry = trim((string) $entry);
            $origin = str_contains($entry, '://') ? self::origin($entry) : (preg_match('/^[a-z0-9.-]+(:\d+)?$/i', $entry) ? 'https://'.strtolower($entry) : null);
            if ($origin !== null) {
                $origins[$origin] = true;
            }
        }

        return array_keys($origins);
    }

    /** @return list<string> host names only, lower-case */
    public function allowedHosts(): array
    {
        return array_values(array_unique(array_filter(array_map(
            fn (string $origin) => strtolower((string) parse_url($origin, PHP_URL_HOST)),
            $this->allowedOrigins(),
        ))));
    }

    public function contentSecurityPolicy(): string
    {
        $origins = implode(' ', $this->allowedOrigins());
        $app = self::origin((string) config('app.url')) ?? "'none'";

        return implode('; ', [
            "default-src 'none'",
            "script-src 'none'",
            "object-src 'none'",
            "frame-src 'none'",
            "media-src 'none'",
            "connect-src 'none'",
            "form-action 'none'",
            "base-uri {$app}",
            trim("img-src {$origins} data:"),
            trim("style-src {$origins} 'unsafe-inline'"),
            trim("font-src {$origins} data:"),
        ]);
    }

    private function absolute(string $url): string
    {
        if (preg_match('#^https?://#i', $url)) {
            return $url;
        }

        return rtrim((string) config('app.url'), '/').'/'.ltrim($url, '/');
    }

    private static function origin(string $url): ?string
    {
        $parts = parse_url($url);
        $scheme = strtolower((string) ($parts['scheme'] ?? ''));
        $host = strtolower((string) ($parts['host'] ?? ''));

        if (! in_array($scheme, ['http', 'https'], true) || $host === '' || ! preg_match('/^[a-z0-9.\-\[\]:]+$/', $host)) {
            return null;
        }

        return $scheme.'://'.$host.(isset($parts['port']) ? ':'.$parts['port'] : '');
    }
}
