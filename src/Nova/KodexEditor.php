<?php

declare(strict_types=1);

namespace Kodex\Editor\Nova;

use Illuminate\Support\Str;
use Kodex\Editor\Http\Controllers\AssetController;
use Kodex\Editor\Kodex;
use Kodex\Editor\Sanitizer\Sanitizer;
use Laravel\Nova\Fields\Expandable;
use Laravel\Nova\Fields\Field;
use Laravel\Nova\Fields\SupportsDependentFields;
use Laravel\Nova\Fields\SupportsFullWidthFields;
use Laravel\Nova\Http\Requests\NovaRequest;

/**
 * Kodex Editor as a Laravel Nova field.
 *
 *     KodexEditor::make('Body')->contentCss(['resources/css/site.css'])->directory('posts')
 *
 * The value is the editor's HTML. It is sanitised when the resource is saved,
 * whatever the model's own casts do. The editor's script is fetched only when
 * a form that uses the field opens; nothing heavy is added to other Nova pages.
 */
class KodexEditor extends Field
{
    use Expandable;
    use SupportsDependentFields;
    use SupportsFullWidthFields;

    /** @var string */
    public $component = 'kodex-editor';

    /** @var bool */
    public $showOnIndex = false;

    /** @var array<string, mixed> Editor options and upload settings handed to Kodex::config(). */
    protected array $editor = [];

    /** @var array<string, mixed>|false */
    protected array|false $upload = [];

    protected function configureDefaults(): void
    {
        parent::configureDefaults();

        $this->fullWidth = true;
    }

    /** Toolbar layout ("undo redo | bold italic | …"), or false for no toolbar. */
    public function toolbar(string|false $layout): static
    {
        return $this->option('toolbar', $layout);
    }

    /** Show the File/Edit/… menu bar, hide it, or list the menus to show. */
    public function menubar(bool|string $menus = true): static
    {
        return $this->option('menubar', $menus);
    }

    /**
     * Stylesheets of the public site (URLs or Vite entry points), so content looks in the editor as it will
     * when published. Defaults to "content_css" in config/kodex.php.
     *
     * @param  list<string>  $stylesheets
     */
    public function contentCss(array $stylesheets): static
    {
        return $this->option('contentCss', $stylesheets);
    }

    public function bodyClass(string $class): static
    {
        return $this->option('bodyClass', $class);
    }

    /** 'frame' (isolated, loads the site's CSS) or 'inline' (inherits Nova's own CSS). */
    public function mode(string $mode): static
    {
        return $this->option('mode', $mode === 'inline' ? 'inline' : 'frame');
    }

    public function height(int|string $height): static
    {
        return $this->option('height', $height === 'auto' ? 'auto' : (int) $height);
    }

    public function minHeight(int $pixels): static
    {
        return $this->option('minHeight', $pixels);
    }

    public function maxHeight(?int $pixels): static
    {
        return $this->option('maxHeight', $pixels);
    }

    /** With nothing selected, formatting applies to the whole paragraph ('block') or to what is typed next ('caret'). */
    public function collapsedSelectionScope(string $scope): static
    {
        return $this->option('collapsedSelectionScope', $scope === 'caret' ? 'caret' : 'block');
    }

    public function fontSizeUnit(string $unit): static
    {
        return $this->option('fontSizeUnit', $unit);
    }

    /** Storage disk for pictures dropped or pasted into this field. */
    public function disk(string $disk): static
    {
        return $this->uploadSetting('disk', $disk);
    }

    /** Folder on the disk for this field's pictures. */
    public function directory(string $directory): static
    {
        return $this->uploadSetting('directory', $directory);
    }

    /** Largest accepted picture, in kilobytes. */
    public function maxUploadSize(int $kilobytes): static
    {
        return $this->uploadSetting('maxSize', $kilobytes);
    }

    /** @param  list<string>  $mimeTypes */
    public function acceptedFileTypes(array $mimeTypes): static
    {
        return $this->uploadSetting('accept', $mimeTypes);
    }

    /** Pictures are embedded in the HTML instead of uploaded. */
    public function withoutUploads(): static
    {
        $this->upload = false;

        return $this;
    }

    /**
     * Any other editor option, by its JavaScript name.
     *
     * @param  array<string, mixed>  $options
     */
    public function editorOptions(array $options): static
    {
        $this->editor = array_merge($this->editor, $options);

        return $this;
    }

    protected function option(string $key, mixed $value): static
    {
        $this->editor[$key] = $value;

        return $this;
    }

    protected function uploadSetting(string $key, mixed $value): static
    {
        if ($this->upload !== false) {
            $this->upload[$key] = $value;
        }

        return $this;
    }

    /** Sanitise on the way in: only what the editor can produce is stored. */
    protected function fillAttributeFromRequest(NovaRequest $request, string $requestAttribute, object $model, string $attribute): void
    {
        if (! $request->exists($requestAttribute)) {
            return;
        }

        $value = $request->input($requestAttribute);
        $html = is_string($value) ? app(Sanitizer::class)->sanitize($value) : '';

        $this->fillModelWithData($model, $html === '' && ($this->nullable ?? false) ? null : $html, $attribute);
    }

    /** @return array<string, mixed> */
    public function jsonSerialize(): array
    {
        $config = Kodex::config(array_merge($this->editor, ['upload' => $this->upload]));
        // The editor module loads its own Word import/export parts; no separate addresses are needed.
        $config['chunks'] = null;

        return array_merge(parent::jsonSerialize(), [
            'shouldShow' => $this->shouldBeExpanded(),
            'excerpt' => Str::limit(trim((string) preg_replace('/\s+/u', ' ', html_entity_decode(strip_tags((string) $this->value), ENT_QUOTES | ENT_HTML5))), 120),
            'kodex' => [
                'config' => $config,
                'module' => AssetController::url('kodex.js'),
                'styles' => AssetController::url('kodex.css'),
            ],
        ]);
    }
}
