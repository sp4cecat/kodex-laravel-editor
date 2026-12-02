<?php

declare(strict_types=1);

namespace Kodex\Editor\Rules;

use Closure;
use Kodex\Editor\Sanitizer\Sanitizer;
use Illuminate\Contracts\Validation\ValidationRule;

/**
 * Validates editor content before it is saved.
 *
 *     'body' => ['required', new KodexContent],                 // length only
 *     'body' => ['required', (new KodexContent)->max(200_000)], // your own limit, in bytes
 *     'body' => ['required', (new KodexContent)->unchanged()],  // also refuse anything the sanitiser would alter
 *
 * The length check matters even without unchanged(): content longer than the
 * sanitiser's maximum makes the KodexHtml cast throw, and a validation error
 * is the better way to hear about it.
 */
final class KodexContent implements ValidationRule
{
    private ?int $max = null;

    private bool $unchanged = false;

    public function __construct(?int $max = null, bool $unchanged = false)
    {
        $this->max = $max;
        $this->unchanged = $unchanged;
    }

    /** Longest content accepted, in bytes. Never more than the sanitiser's own maximum. */
    public function max(int $bytes): self
    {
        $this->max = $bytes;

        return $this;
    }

    /**
     * Fail when sanitising would change the content. Use it where content can
     * only come from the editor, to turn tampered requests into errors instead
     * of quietly cleaning them. Attribute order and spacing do not count as changes.
     */
    public function unchanged(bool $unchanged = true): self
    {
        $this->unchanged = $unchanged;

        return $this;
    }

    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        if ($value === null || $value === '') {
            return;
        }

        if (! is_string($value)) {
            $fail('The :attribute must be text.');

            return;
        }

        $sanitizer = app(Sanitizer::class);
        $limit = min($this->max ?? PHP_INT_MAX, $sanitizer->options()->maxInputLength);

        if (strlen($value) > $limit) {
            $fail('The :attribute is too long.');

            return;
        }

        if ($this->unchanged && ! $sanitizer->isClean($value)) {
            $fail('The :attribute contains formatting that is not allowed.');
        }
    }
}
