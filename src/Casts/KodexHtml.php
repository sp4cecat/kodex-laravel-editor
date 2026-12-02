<?php

declare(strict_types=1);

namespace Kodex\Editor\Casts;

use Kodex\Editor\Sanitizer\Sanitizer;
use Illuminate\Contracts\Database\Eloquent\CastsAttributes;
use Illuminate\Database\Eloquent\Model;

/**
 * Sanitises editor content whenever it is assigned to the model.
 *
 *     protected function casts(): array
 *     {
 *         return ['body' => KodexHtml::class];
 *     }
 *
 * Reading gives a plain string: the HTML exactly as stored. It is not wrapped
 * in an Htmlable object, so {{ $post->body }} still escapes it; render it with
 * <x-kodex::content :html="$post->body" />.
 *
 * Only writes that go through the model are sanitised. Rows written another
 * way (query builder, imports, older data) are not, which is why the content
 * component sanitises again unless told the value is clean.
 *
 * @implements CastsAttributes<string|null, string|null>
 */
final class KodexHtml implements CastsAttributes
{
    public function get(Model $model, string $key, mixed $value, array $attributes): ?string
    {
        return $value === null ? null : (string) $value;
    }

    /** @throws \Kodex\Editor\Exceptions\ContentTooLong */
    public function set(Model $model, string $key, mixed $value, array $attributes): ?string
    {
        if ($value === null) {
            return null;
        }

        return app(Sanitizer::class)->sanitize((string) $value);
    }
}
