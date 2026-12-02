<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

use Symfony\Component\HtmlSanitizer\Parser\ParserInterface;

/**
 * The parser handed to symfony/html-sanitizer. It parses the input as an HTML
 * fragment and runs the DomNormalizer on the tree, so the sanitiser's visitor
 * walks the very tree that was normalised: one parse, one serialisation.
 *
 * PHP 8.4+ uses the built-in HTML5 parser (the same tree a browser builds).
 * PHP 8.3 falls back to masterminds/html5, which symfony/html-sanitizer 7.4
 * installs there.
 */
final class NormalizingParser implements ParserInterface
{
    /** @param (callable(string): ?object)|null $parse replaces the built-in parsing (used by the tests) */
    public function __construct(private DomNormalizer $normalizer, private $parse = null)
    {
    }

    public function parse(string $html, string $context = 'body'): \Dom\Node|\DOMNode|null
    {
        $root = $this->parse !== null ? ($this->parse)($html) : self::fragment($html);

        if ($root === null) {
            return null;
        }

        $this->normalizer->normalize($root);

        return $root->hasChildNodes() ? $root : null;
    }

    public static function fragment(string $html): \Dom\Node|\DOMNode|null
    {
        if (\PHP_VERSION_ID >= 80400) {
            // Fragment parsing in a <body> context: what element.innerHTML does in a browser.
            $body = \Dom\HTMLDocument::createEmpty()->createElement('body');
            $body->innerHTML = $html;

            return $body;
        }

        return self::legacyFragment($html);
    }

    public static function legacyFragment(string $html): ?\DOMNode
    {
        if (! class_exists(\Masterminds\HTML5::class)) {
            throw new \LogicException('Kodex needs PHP 8.4 or the masterminds/html5 package to parse HTML.');
        }

        return (new \Masterminds\HTML5(['disable_html_ns' => true]))->loadHTMLFragment($html);
    }
}
