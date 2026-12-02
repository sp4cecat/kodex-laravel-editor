<?php

declare(strict_types=1);

namespace Kodex\Editor\Filament;

use Closure;
use Filament\Forms\Components\Concerns\HasPlaceholder;
use Filament\Forms\Components\Field;
use Filament\Support\Concerns\HasExtraAlpineAttributes;
use Kodex\Editor\Kodex;
use Kodex\Editor\Rules\KodexContent;
use Kodex\Editor\Sanitizer\Sanitizer;

if (! class_exists(Field::class)) {
    throw new \LogicException('The KodexEditor field needs Filament: composer require filament/filament (or filament/forms).');
}

/**
 * Kodex Editor as a Filament form field (Filament 4 and 5).
 *
 *     KodexEditor::make('body')
 *         ->contentCss([Vite::asset('resources/css/site.css')])
 *         ->directory('posts')
 *
 * The field's state is the HTML string. It is sanitised when the form is
 * saved, so the value your code receives is always in the content format,
 * whether or not the model also casts the column with KodexHtml.
 */
class KodexEditor extends Field
{
    use HasExtraAlpineAttributes;
    use HasPlaceholder;

    /** @var view-string */
    protected string $view = 'kodex::filament.kodex-editor';

    protected string|false|Closure|null $toolbar = null;

    protected bool|string|Closure|null $menubar = null;

    protected bool|Closure|null $statusbar = null;

    /** @var array<string>|Closure|null */
    protected array|Closure|null $contentCss = null;

    protected string|Closure|null $bodyClass = null;

    protected string|Closure|null $mode = null;

    protected int|string|Closure|null $height = null;

    protected int|Closure|null $minHeight = null;

    protected int|false|Closure|null $maxHeight = false;

    protected string|Closure|null $disk = null;

    protected string|Closure|null $directory = null;

    protected int|Closure|null $maxUploadSize = null;

    /** @var array<string>|Closure|null */
    protected array|Closure|null $acceptedFileTypes = null;

    protected bool|Closure $hasUploads = true;

    protected string|Closure|null $collapsedSelectionScope = null;

    protected string|Closure|null $fontSizeUnit = null;

    protected string|Closure|null $documentTitle = null;

    /** @var array<string, mixed>|Closure */
    protected array|Closure $editorOptions = [];

    protected function setUp(): void
    {
        parent::setUp();

        // Too-long content becomes a validation message rather than an exception from the sanitiser.
        $this->rule(new KodexContent());

        // Whatever the browser sent, what leaves the form is sanitised.
        $this->dehydrateStateUsing(static fn (mixed $state): ?string => is_string($state) ? app(Sanitizer::class)->sanitize($state) : null);
    }

    /** Toolbar layout such as "undo redo | bold italic", or false for no toolbar. */
    public function toolbar(string|false|Closure|null $toolbar): static
    {
        $this->toolbar = $toolbar;

        return $this;
    }

    /** true, false, or the menus to show: "file edit view insert format table tools help". */
    public function menubar(bool|string|Closure|null $menubar = true): static
    {
        $this->menubar = $menubar;

        return $this;
    }

    public function statusbar(bool|Closure|null $condition = true): static
    {
        $this->statusbar = $condition;

        return $this;
    }

    /**
     * The site's public stylesheets, as URLs or Vite entry points, loaded into the editing area.
     * Replaces the "content_css" list from config/kodex.php for this field.
     *
     * @param  array<string>|Closure|null  $stylesheets
     */
    public function contentCss(array|Closure|null $stylesheets): static
    {
        $this->contentCss = $stylesheets;

        return $this;
    }

    public function bodyClass(string|Closure|null $class): static
    {
        $this->bodyClass = $class;

        return $this;
    }

    /** "frame" isolates the content and loads contentCss; "inline" edits in the page and inherits its CSS. */
    public function mode(string|Closure|null $mode): static
    {
        $this->mode = $mode;

        return $this;
    }

    /** Height in pixels, or "auto" to grow with the content. */
    public function height(int|string|Closure|null $height): static
    {
        $this->height = $height;

        return $this;
    }

    public function minHeight(int|Closure|null $pixels): static
    {
        $this->minHeight = $pixels;

        return $this;
    }

    /** Pixels, or null for no limit. */
    public function maxHeight(int|Closure|null $pixels): static
    {
        $this->maxHeight = $pixels;

        return $this;
    }

    /** Filesystem disk uploads are stored on. */
    public function disk(string|Closure|null $disk): static
    {
        $this->disk = $disk;

        return $this;
    }

    /** Folder on the disk uploads are stored in. */
    public function directory(string|Closure|null $directory): static
    {
        $this->directory = $directory;

        return $this;
    }

    /** Largest upload accepted, in kilobytes. */
    public function maxUploadSize(int|Closure|null $kilobytes): static
    {
        $this->maxUploadSize = $kilobytes;

        return $this;
    }

    /**
     * MIME types accepted for upload. Only image types the package supports are kept; SVG never is.
     *
     * @param  array<string>|Closure|null  $types
     */
    public function acceptedFileTypes(array|Closure|null $types): static
    {
        $this->acceptedFileTypes = $types;

        return $this;
    }

    /** Turn uploads off: pasted and dropped images are then not stored on the server. */
    public function uploads(bool|Closure $condition = true): static
    {
        $this->hasUploads = $condition;

        return $this;
    }

    /** With nothing selected, format the whole paragraph ("block") or what is typed next ("caret"). */
    public function collapsedSelectionScope(string|Closure|null $scope): static
    {
        $this->collapsedSelectionScope = $scope;

        return $this;
    }

    /** Unit font sizes are entered in: "px", "pt", "rem", "em" or "%". */
    public function fontSizeUnit(string|Closure|null $unit): static
    {
        $this->fontSizeUnit = $unit;

        return $this;
    }

    /** Title used for exported files. Defaults to the field's label. */
    public function documentTitle(string|Closure|null $title): static
    {
        $this->documentTitle = $title;

        return $this;
    }

    /**
     * Any other editor option, by its JavaScript name (see KodexOptions). Applied last.
     *
     * @param  array<string, mixed>|Closure  $options
     */
    public function editorOptions(array|Closure $options): static
    {
        $this->editorOptions = $options;

        return $this;
    }

    /**
     * The object handed to the editor in the browser.
     *
     * @return array<string, mixed>
     */
    public function getEditorConfig(): array
    {
        $options = [
            'toolbar' => $this->evaluate($this->toolbar),
            'menubar' => $this->evaluate($this->menubar),
            'statusbar' => $this->evaluate($this->statusbar),
            'contentCss' => $this->evaluate($this->contentCss),
            'bodyClass' => $this->evaluate($this->bodyClass),
            'mode' => $this->evaluate($this->mode),
            'height' => $this->evaluate($this->height),
            'minHeight' => $this->evaluate($this->minHeight),
            'placeholder' => $this->getPlaceholder(),
            'collapsedSelectionScope' => $this->evaluate($this->collapsedSelectionScope),
            'fontSizeUnit' => $this->evaluate($this->fontSizeUnit),
            'documentTitle' => $this->evaluate($this->documentTitle) ?? strip_tags((string) $this->getLabel()),
        ];

        $options = array_filter($options, static fn (mixed $value): bool => $value !== null);

        // null is meaningful for maxHeight ("no limit"), so "not set" is tracked as false.
        if ($this->maxHeight !== false) {
            $options['maxHeight'] = $this->evaluate($this->maxHeight);
        }

        $options['upload'] = $this->evaluate($this->hasUploads)
            ? array_filter([
                'disk' => $this->evaluate($this->disk),
                'directory' => $this->evaluate($this->directory),
                'maxSize' => $this->evaluate($this->maxUploadSize),
                'accept' => $this->evaluate($this->acceptedFileTypes),
            ], static fn (mixed $value): bool => $value !== null)
            : false;

        return Kodex::config([...$options, ...(array) $this->evaluate($this->editorOptions)]);
    }
}
