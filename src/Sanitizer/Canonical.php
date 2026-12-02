<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

/**
 * A canonical spelling of an HTML fragment, for comparing two fragments
 * without caring about attribute order, quoting, entity spelling, void-element
 * slashes, the order and spacing of style declarations, or whitespace between
 * blocks. It is a comparison key only — never output it.
 */
final class Canonical
{
    private const VOID = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'];

    /** Elements whose text is laid out as written. */
    private const PRESERVE = ['pre', 'code', 'textarea'];

    public static function html(string $html): string
    {
        if (trim($html) === '') {
            return '';
        }

        if (! mb_check_encoding($html, 'UTF-8')) {
            $html = mb_scrub($html, 'UTF-8');
        }

        $root = NormalizingParser::fragment($html);

        return $root === null ? '' : trim(self::children($root, false));
    }

    private static function children(object $node, bool $preserve): string
    {
        $out = '';
        foreach ($node->childNodes ?? [] as $child) {
            if ($child->nodeType === XML_TEXT_NODE) {
                $text = (string) $child->textContent;
                if (! $preserve) {
                    // Whitespace-only text between elements is layout, not content.
                    if (trim($text) === '') {
                        continue;
                    }
                    $text = preg_replace('/\s+/', ' ', $text) ?? $text;
                }
                $out .= htmlspecialchars($text, ENT_NOQUOTES | ENT_SUBSTITUTE, 'UTF-8');
            } elseif ($child->nodeType === XML_ELEMENT_NODE) {
                $out .= self::element($child, $preserve);
            } elseif ($child->nodeType === XML_COMMENT_NODE) {
                $out .= '<!--'.$child->textContent.'-->';
            }
        }

        return $out;
    }

    private static function element(object $element, bool $preserve): string
    {
        $name = strtolower($element->nodeName);
        $attributes = [];

        foreach ($element->attributes ?? [] as $attribute) {
            $attributeName = strtolower($attribute->nodeName);
            $value = (string) $attribute->value;

            if ($attributeName === 'style') {
                $declarations = array_filter(array_map(
                    fn (string $d) => preg_replace('/\s*:\s*/', ': ', preg_replace('/\s+/', ' ', trim($d)) ?? '', 1),
                    explode(';', $value),
                ));
                sort($declarations);
                $value = implode('; ', $declarations);
            } elseif ($attributeName === 'class') {
                $value = implode(' ', preg_split('/\s+/', trim($value), -1, PREG_SPLIT_NO_EMPTY) ?: []);
            }

            $attributes[$attributeName] = $attributeName.'="'.htmlspecialchars($value, ENT_COMPAT | ENT_SUBSTITUTE, 'UTF-8').'"';
        }

        ksort($attributes);
        $open = '<'.$name.($attributes === [] ? '' : ' '.implode(' ', $attributes)).'>';

        if (in_array($name, self::VOID, true)) {
            return $open;
        }

        return $open.self::children($element, $preserve || in_array($name, self::PRESERVE, true)).'</'.$name.'>';
    }
}
