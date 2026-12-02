<?php

declare(strict_types=1);

namespace Kodex\Editor\View\Components;

use Kodex\Editor\Rendering\ContentStyles;
use Kodex\Editor\Sanitizer\Sanitizer;
use Illuminate\Contracts\Support\Htmlable;
use Illuminate\Contracts\View\View;
use Illuminate\Support\HtmlString;
use Illuminate\View\Component;

/**
 * <x-kodex::content :html="$post->body" />
 *
 * Wraps saved content in <div class="kodex-content"> and makes sure the
 * stylesheets it needs are on the page. The HTML is sanitised here unless you
 * pass `clean` to say it already was (for example because it was saved through
 * the KodexHtml cast and nothing else writes that column).
 */
final class Content extends Component
{
    public HtmlString $content;

    public HtmlString $styles;

    public string $stylesMode;

    public string $stack;

    public string $bodyClass;

    public function __construct(
        Sanitizer $sanitizer,
        ContentStyles $contentStyles,
        string|Htmlable|null $html = '',
        bool $clean = false,
        ?string $bodyClass = null,
    ) {
        $html = $html instanceof Htmlable ? $html->toHtml() : (string) $html;
        $html = $clean ? $html : $sanitizer->sanitize($html);

        $this->content = new HtmlString($html);
        $this->bodyClass = $bodyClass ?? (string) config('kodex.body_class', '');
        $this->stylesMode = (string) config('kodex.render.styles', 'inline');
        $this->stack = (string) config('kodex.render.stack', 'styles');

        $contentStyles->register($html);
        $this->styles = $this->stylesMode === 'manual' ? new HtmlString('') : $contentStyles->flush();
    }

    public function render(): View
    {
        return view('kodex::components.content');
    }
}
