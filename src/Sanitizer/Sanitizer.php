<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

use Kodex\Editor\Exceptions\ContentTooLong;
use Symfony\Component\HtmlSanitizer\HtmlSanitizer;
use Symfony\Component\HtmlSanitizer\HtmlSanitizerConfig;
use Symfony\Component\HtmlSanitizer\Visitor\AttributeSanitizer\UrlAttributeSanitizer;

/**
 * Reduces any HTML to the Kodex content format (docs/content-format.md).
 *
 *     app(Sanitizer::class)->sanitize($html);
 *
 * Always returns a string. The only exception it throws is ContentTooLong, for
 * input longer than the configured maximum: such input is rejected, never cut.
 */
final class Sanitizer
{
    private ?HtmlSanitizer $engine = null;

    private Manifest $manifest;

    private SanitizerOptions $options;

    /** @var (callable(string): ?object)|null */
    private $parse = null;

    public function __construct(?SanitizerOptions $options = null, ?Manifest $manifest = null)
    {
        $this->options = $options ?? new SanitizerOptions();
        $this->manifest = $manifest ?? Manifest::default();
    }

    /** @throws ContentTooLong */
    public function sanitize(?string $html): string
    {
        $html ??= '';

        if (strlen($html) > $this->options->maxInputLength) {
            throw new ContentTooLong(strlen($html), $this->options->maxInputLength);
        }

        if (trim($html) === '') {
            return '';
        }

        // Invalid byte sequences become U+FFFD instead of making the whole input unusable.
        if (! mb_check_encoding($html, 'UTF-8')) {
            $html = mb_scrub($html, 'UTF-8');
        }

        return $this->engine()->sanitize($html);
    }

    /** True when sanitising would leave the content as it is (attribute order and spacing aside). */
    public function isClean(string $html): bool
    {
        try {
            return Canonical::html($this->sanitize($html)) === Canonical::html($html);
        } catch (ContentTooLong) {
            return false;
        }
    }

    public function options(): SanitizerOptions
    {
        return $this->options;
    }

    public function manifest(): Manifest
    {
        return $this->manifest;
    }

    /**
     * A copy that parses with the given callable instead of the built-in parser.
     *
     * @internal used by the test suite to exercise the PHP 8.3 code path
     *
     * @param  callable(string): ?object  $parse
     */
    public function withParser(callable $parse): self
    {
        $clone = clone $this;
        $clone->parse = $parse;
        $clone->engine = null;

        return $clone;
    }

    private function engine(): HtmlSanitizer
    {
        if ($this->engine !== null) {
            return $this->engine;
        }

        $values = new ValueParser($this->manifest);
        $url = $this->manifest->section('url');

        $config = (new HtmlSanitizerConfig())
            ->allowLinkSchemes($url['link']['schemes'] ?? ['http', 'https', 'mailto', 'tel'])
            ->allowRelativeLinks()
            ->allowMediaSchemes([...($url['media']['schemes'] ?? ['http', 'https']), ...($this->options->allowDataImages ? ['data'] : [])])
            ->allowRelativeMedias()
            // The library cuts input at 20,000 characters unless told otherwise. Longer
            // input than our own maximum never gets here: sanitize() rejects it first.
            ->withMaxInputLength($this->options->maxInputLength);

        // The library checks URL attributes itself when it writes them. Asking it
        // during normalisation too means a URL is either kept by both or by neither.
        $libraryUrls = new UrlAttributeSanitizer();
        $attributes = new AttributeValidator(
            $this->manifest,
            $this->options,
            fn (string $kind, string $value) => $libraryUrls->sanitizeAttribute($kind === 'link' ? 'a' : 'img', $kind === 'link' ? 'href' : 'src', $value, $config),
        );

        $config = $config->withAttributeSanitizer(new ManifestAttributeSanitizer($this->manifest, $attributes, $values));

        // Only the manifest's elements are allowed; everything else keeps the
        // library's default action, which is to drop the element with its content.
        foreach ($this->manifest->elementNames() as $element) {
            $config = $config->allowElement($element, $this->manifest->attributeNames($element));
        }

        return $this->engine = new HtmlSanitizer(
            $config,
            new NormalizingParser(new DomNormalizer($this->manifest, $attributes, $values), $this->parse),
        );
    }
}
