<?php

declare(strict_types=1);

namespace Kodex\Editor\Documents;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use Kodex\Editor\Casts\KodexHtml;

/**
 * A free-standing document managed by the Kodex Documents tool.
 *
 *     <x-kodex::content :html="\Kodex\Editor\Documents\Document::html('terms')" />
 *
 * @property int $id
 * @property string $title
 * @property string $slug
 * @property string|null $body
 */
class Document extends Model
{
    protected $table = 'kodex_documents';

    protected $fillable = ['title', 'slug', 'body'];

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['body' => KodexHtml::class];
    }

    /** The sanitised HTML of the document with this slug, or an empty string when there is none. */
    public static function html(string $slug): string
    {
        return (string) (static::query()->where('slug', $slug)->value('body') ?? '');
    }

    /** A slug made from the title that no other document uses. */
    public static function uniqueSlug(string $source, ?int $ignoreId = null): string
    {
        $base = Str::slug($source) ?: 'document';
        $slug = $base;

        for ($n = 2; static::query()->where('slug', $slug)->when($ignoreId, fn ($q) => $q->whereKeyNot($ignoreId))->exists(); $n++) {
            $slug = "{$base}-{$n}";
        }

        return $slug;
    }
}
