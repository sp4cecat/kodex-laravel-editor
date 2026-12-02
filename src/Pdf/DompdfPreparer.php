<?php

declare(strict_types=1);

namespace Kodex\Editor\Pdf;

use Kodex\Editor\Sanitizer\NormalizingParser;

/**
 * Rewrites sanitised content into what dompdf can lay out. dompdf has no
 * iframes, video, aspect-ratio or <details>, and a cropped image would show
 * stretched, so: embeds and media become links, crops are shown uncropped,
 * collapsible sections are shown open, check lists get text boxes, and
 * site-relative URLs are made absolute.
 *
 * The result is only ever given to dompdf, never sent to a browser.
 */
final class DompdfPreparer
{
    public function prepare(string $html, string $appUrl): string
    {
        if (trim($html) === '') {
            return '';
        }

        $root = NormalizingParser::fragment($html);
        if ($root === null) {
            return '';
        }

        $document = $root->ownerDocument;
        $appUrl = rtrim($appUrl, '/');

        foreach ($this->elements($root) as $element) {
            if ($element->parentNode === null) {
                continue;
            }

            $name = strtolower($element->nodeName);
            $marker = (string) $element->getAttribute('data-kodex');

            if ($name === 'div' && $marker === 'embed') {
                $frame = $this->firstChild($element, 'iframe');
                $this->replaceWithLink($element, (string) $frame?->getAttribute('src'), (string) $frame?->getAttribute('title'));
            } elseif ($name === 'video' || $name === 'audio') {
                $this->replaceWithLink($element, $this->absolute((string) $element->getAttribute('src'), $appUrl), '');
            } elseif ($name === 'span' && str_contains(' '.$element->getAttribute('class').' ', ' kodex-crop ')) {
                $image = $this->firstChild($element, 'img');
                if ($image !== null) {
                    $image->removeAttribute('style');
                    $image->removeAttribute('data-crop');
                    if (($width = $this->declaration((string) $element->getAttribute('style'), 'width')) !== null) {
                        $image->setAttribute('style', 'width: '.$width);
                    }
                    $element->parentNode->replaceChild($image, $element);
                } else {
                    $element->parentNode->removeChild($element);
                }
            } elseif ($name === 'details') {
                $block = $document->createElement('div');
                foreach (iterator_to_array($element->childNodes, false) as $child) {
                    if ($child->nodeType === XML_ELEMENT_NODE && strtolower($child->nodeName) === 'summary') {
                        $heading = $document->createElement('p');
                        $strong = $document->createElement('strong');
                        foreach (iterator_to_array($child->childNodes, false) as $inline) {
                            $strong->appendChild($inline);
                        }
                        $heading->appendChild($strong);
                        $block->appendChild($heading);
                    } else {
                        $block->appendChild($child);
                    }
                }
                $element->parentNode->replaceChild($block, $element);
            } elseif ($name === 'li' && $element->getAttribute('data-type') === 'taskItem') {
                $box = $document->createTextNode($element->getAttribute('data-checked') === 'true' ? '[x] ' : '[ ] ');
                $target = $this->firstChild($element, 'p') ?? $element;
                $target->insertBefore($box, $target->firstChild);
            }
        }

        foreach ($this->elements($root) as $element) {
            foreach (['src', 'href', 'poster'] as $attribute) {
                if ($element->hasAttribute($attribute)) {
                    $element->setAttribute($attribute, $this->absolute((string) $element->getAttribute($attribute), $appUrl));
                }
            }
        }

        return $root instanceof \DOMNode
            ? (new \Masterminds\HTML5(['disable_html_ns' => true]))->saveHTML($root)
            : $root->innerHTML;
    }

    /** @return list<object> every element under $root, parents before children */
    private function elements(object $root): array
    {
        $found = [];
        $stack = [$root];

        while ($stack !== []) {
            $node = array_pop($stack);
            foreach (array_reverse(iterator_to_array($node->childNodes, false)) as $child) {
                if ($child->nodeType === XML_ELEMENT_NODE) {
                    $stack[] = $child;
                }
            }
            if ($node !== $root) {
                $found[] = $node;
            }
        }

        return $found;
    }

    private function firstChild(object $element, string $name): ?object
    {
        foreach ($element->childNodes as $child) {
            if ($child->nodeType === XML_ELEMENT_NODE && strtolower($child->nodeName) === $name) {
                return $child;
            }
        }

        return null;
    }

    private function replaceWithLink(object $element, string $url, string $label): void
    {
        $document = $element->ownerDocument;

        if ($url === '') {
            $element->parentNode->removeChild($element);

            return;
        }

        $paragraph = $document->createElement('p');
        $link = $document->createElement('a');
        $link->setAttribute('href', $url);
        $link->appendChild($document->createTextNode($label !== '' ? $label.' ('.$url.')' : $url));
        $paragraph->appendChild($link);
        $element->parentNode->replaceChild($paragraph, $element);
    }

    private function absolute(string $url, string $appUrl): string
    {
        if ($url === '' || str_starts_with($url, '#') || preg_match('#^([a-z][a-z0-9+.-]*:|//)#i', $url)) {
            return $url;
        }

        return $appUrl.'/'.ltrim($url, '/');
    }

    private function declaration(string $style, string $property): ?string
    {
        foreach (explode(';', $style) as $declaration) {
            [$name, $value] = array_pad(explode(':', $declaration, 2), 2, '');
            if (strtolower(trim($name)) === $property && trim($value) !== '') {
                return trim($value);
            }
        }

        return null;
    }
}
