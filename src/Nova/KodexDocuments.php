<?php

declare(strict_types=1);

namespace Kodex\Editor\Nova;

use Illuminate\Http\Request;
use Laravel\Nova\Menu\MenuSection;
use Laravel\Nova\Tool;

/**
 * A Nova tool: a "Documents" page for free-standing content written in Kodex
 * Editor (terms, about pages, snippets), stored in the kodex_documents table.
 *
 *     // app/Providers/NovaServiceProvider.php
 *     public function tools(): array
 *     {
 *         return [KodexDocuments::make()];
 *     }
 *
 * Publish and run its migration first:
 *     php artisan vendor:publish --tag=kodex-documents-migration && php artisan migrate
 */
class KodexDocuments extends Tool
{
    public const PATH = 'kodex-documents';

    /** @var array<string, mixed> Editor options for the tool's editor, as for the field. */
    public static array $editorOptions = [];

    protected string $label = 'Documents';

    protected string $icon = 'document-text';

    /** Name shown in Nova's sidebar. */
    public function label(string $label): static
    {
        $this->label = $label;

        return $this;
    }

    /** A Heroicon name for the sidebar. */
    public function icon(string $icon): static
    {
        $this->icon = $icon;

        return $this;
    }

    /**
     * Editor options for the tool (toolbar, contentCss, upload settings under "upload", …).
     *
     * @param  array<string, mixed>  $options
     */
    public function editorOptions(array $options): static
    {
        static::$editorOptions = $options;

        return $this;
    }

    public function menu(Request $request): MenuSection
    {
        return MenuSection::make(__($this->label))
            ->path('/'.self::PATH)
            ->icon($this->icon);
    }
}
