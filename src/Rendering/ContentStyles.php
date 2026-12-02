<?php

declare(strict_types=1);

namespace Kodex\Editor\Rendering;

use Kodex\Editor\Fonts\FontCatalogue;
use Illuminate\Support\HtmlString;

/**
 * The stylesheets rendered content needs: the Kodex content stylesheet and
 * one stylesheet per web font the content uses. One instance lives for one
 * request and remembers what it has already printed, so each tag appears once
 * per page however many pieces of content the page shows.
 */
final class ContentStyles
{
    /** @var array<string, string> tag key => html */
    private array $pending = [];

    /** @var array<string, true> */
    private array $printed = [];

    public function __construct(private FontCatalogue $fonts)
    {
    }

    /** Note that a piece of content is on the page. */
    public function register(string $html): void
    {
        $this->queue('content-css', $this->contentStylesheetTag());

        foreach ($this->fontStylesheets($html) as $url) {
            $this->queue('font:'.$url, '<link rel="stylesheet" href="'.e($url).'">');
        }
    }

    /** The tags not printed yet, marked as printed. */
    public function flush(): HtmlString
    {
        $tags = implode("\n", $this->pending);
        $this->printed += array_fill_keys(array_keys($this->pending), true);
        $this->pending = [];

        return new HtmlString($tags);
    }

    /** For @kodexStyles: the content stylesheet (always) and every font registered so far. */
    public function all(): HtmlString
    {
        $this->queue('content-css', $this->contentStylesheetTag());

        return $this->flush();
    }

    /**
     * Stylesheet URLs for the font families used in a piece of sanitised
     * content that the provider's catalogue knows.
     *
     * @return list<string>
     */
    public function fontStylesheets(string $html): array
    {
        if (! str_contains($html, 'font-family') || ! $this->fonts->available()) {
            return [];
        }

        // Reading only: the HTML is not changed. Take each style attribute, decode it
        // (sanitised content writes quotes as &#34;), then read its font-family list.
        preg_match_all('/\sstyle\s*=\s*(?:"([^"]*)"|\'([^\']*)\')/i', $html, $attributes, PREG_SET_ORDER);

        $urls = [];
        foreach ($attributes as $attribute) {
            $style = html_entity_decode($attribute[1] !== '' ? $attribute[1] : ($attribute[2] ?? ''), ENT_QUOTES | ENT_HTML5, 'UTF-8');

            if (! preg_match('/(?:^|;)\s*font-family\s*:\s*([^;]+)/i', $style, $match)) {
                continue;
            }

            foreach (explode(',', $match[1]) as $name) {
                $name = trim($name, " \t\n\r\"'");
                if ($name !== '' && $this->fonts->has($name) && ($url = $this->fonts->stylesheetUrl($name)) !== null) {
                    $urls[$url] = true;
                }
            }
        }

        return array_keys($urls);
    }

    /** A <link> to the published stylesheet, or the stylesheet itself when it has not been published. */
    public function contentStylesheetTag(): string
    {
        $published = public_path('vendor/kodex/content.css');

        if (is_file($published)) {
            return '<link rel="stylesheet" href="'.e(asset('vendor/kodex/content.css').'?v='.filemtime($published)).'">';
        }

        return '<style data-kodex-content>'.$this->contentCss().'</style>';
    }

    public function contentCss(): string
    {
        $css = (string) @file_get_contents(dirname(__DIR__, 2).'/dist/content.css');

        // The file is ours, but it is about to sit inside a <style> element.
        return str_ireplace('</style', '<\/style', $css);
    }

    private function queue(string $key, string $tag): void
    {
        if (! isset($this->printed[$key])) {
            $this->pending[$key] = $tag;
        }
    }
}
