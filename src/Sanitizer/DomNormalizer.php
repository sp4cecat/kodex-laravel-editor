<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

use Kodex\Editor\Sanitizer\Css\Style;
use SplObjectStorage;

/**
 * The context-aware pass. It walks the parsed tree before symfony/html-sanitizer
 * serialises it and makes every element conform to one manifest variant:
 * attributes are rebuilt from validated values, styles are re-serialised from
 * the typed model, derived values (crop, float, table margins, rel) are
 * recomputed, and elements in the wrong place are unwrapped or removed.
 *
 * It works on both PHP DOM APIs (\Dom\Node on PHP 8.4+, \DOMNode before) and
 * never throws on odd markup: whatever it cannot place, it removes.
 */
final class DomNormalizer
{
    private const XHTML = 'http://www.w3.org/1999/xhtml';

    /** Images whose crop was checked by their wrapper: node => [Crop, width, height]. */
    private SplObjectStorage $crops;

    private int $maxDepth;

    public function __construct(
        private Manifest $manifest,
        private AttributeValidator $attributes,
        private ValueParser $values,
    ) {
        $this->crops = new SplObjectStorage();
        $this->maxDepth = $manifest->maxDepth();
    }

    public function normalize(object $root): void
    {
        $this->crops = new SplObjectStorage();
        $this->walk($root, 0);
        $this->crops = new SplObjectStorage();
    }

    private function walk(object $parent, int $depth): void
    {
        foreach (self::children($parent) as $child) {
            $this->process($child, $depth + 1);
        }
    }

    private function process(object $node, int $depth): void
    {
        if ($node->nodeType === XML_TEXT_NODE) {
            return;
        }

        // Comments, CDATA, processing instructions, doctypes.
        if ($node->nodeType !== XML_ELEMENT_NODE) {
            self::remove($node);

            return;
        }

        // Foreign content (svg, math) goes with everything inside it, and so does
        // anything nested deeper than real content ever is.
        $namespace = $node->namespaceURI;
        if (($namespace !== null && $namespace !== '' && $namespace !== self::XHTML) || $depth > $this->maxDepth) {
            self::remove($node);

            return;
        }

        $name = strtolower($node->nodeName);

        if (($newName = $this->manifest->renameOf($name)) !== null) {
            $node = self::rename($node, $newName);
            $name = $newName;
        }

        if (! $this->manifest->hasElement($name)) {
            $this->manifest->shouldUnwrap($name) ? $this->unwrap($node, $depth) : self::remove($node);

            return;
        }

        if ($name === 'table' && ! $this->restructureTable($node)) {
            self::remove($node);

            return;
        }

        $variant = $this->pickVariant($node, $name);
        if ($variant === null) {
            $this->manifest->otherwise($name) === 'unwrap' ? $this->unwrap($node, $depth) : self::remove($node);

            return;
        }

        $isCropWrapper = $this->isCropWrapper($name, $variant);
        $wrapperRatio = null;

        if ($isCropWrapper && ($wrapperRatio = $this->resolveCrop($node)) === null) {
            $this->unwrap($node, $depth);

            return;
        }

        if (! $this->rebuildAttributes($node, $name, $variant, $wrapperRatio)) {
            $variant['onInvalid'] === 'unwrap' ? $this->unwrap($node, $depth) : self::remove($node);

            return;
        }

        if ($variant['unwrapIfBare'] && ! $node->hasAttributes()) {
            $this->unwrap($node, $depth);

            return;
        }

        if ($variant['content'] === 'empty') {
            foreach (self::children($node) as $child) {
                self::remove($child);
            }
        } elseif ($variant['content'] === 'text') {
            $text = (string) $node->textContent;
            foreach (self::children($node) as $child) {
                self::remove($child);
            }
            if ($text !== '') {
                $node->appendChild($node->ownerDocument->createTextNode($text));
            }
        } else {
            $this->walk($node, $depth);
        }

        if ($variant['requiresChild'] !== null && ! self::hasElementChild($node, $variant['requiresChild'])) {
            self::remove($node);
        }
    }

    /** Replace an element by its children, then process those in their new place. */
    private function unwrap(object $node, int $depth): void
    {
        $parent = $node->parentNode;
        if ($parent === null) {
            return;
        }

        $children = self::children($node);
        foreach ($children as $child) {
            $parent->insertBefore($child, $node);
        }
        $parent->removeChild($node);

        foreach ($children as $child) {
            $this->process($child, $depth + 1);
        }
    }

    /**
     * @return array<string, mixed>|null
     */
    private function pickVariant(object $node, string $name): ?array
    {
        foreach ($this->manifest->variants($name) as $variant) {
            if ($this->matches($node, $variant['match']) && $this->hasParent($node, $variant['parent'])) {
                return $variant;
            }
        }

        return null;
    }

    /** @param array<string, mixed> $conditions */
    private function matches(object $node, array $conditions): bool
    {
        foreach ($conditions as $attribute => $expected) {
            if (! $node->hasAttribute($attribute)) {
                return false;
            }

            $actual = trim((string) $node->getAttribute($attribute));

            if (is_array($expected)) {
                if (! self::hasToken($actual, (string) ($expected['hasToken'] ?? ''))) {
                    return false;
                }
            } elseif ($actual !== $expected) {
                return false;
            }
        }

        return true;
    }

    /** @param list<list<array{name: string, class: ?string, attribute: ?string, value: ?string}>> $paths */
    private function hasParent(object $node, array $paths): bool
    {
        if ($paths === []) {
            return true;
        }

        foreach ($paths as $steps) {
            $current = $node->parentNode;
            $ok = true;

            for ($i = count($steps) - 1; $i >= 0; $i--) {
                $step = $steps[$i];

                if ($current === null || $current->nodeType !== XML_ELEMENT_NODE || strtolower($current->nodeName) !== $step['name']
                    || ($step['class'] !== null && ! self::hasToken((string) $current->getAttribute('class'), $step['class']))
                    || ($step['attribute'] !== null && (string) $current->getAttribute($step['attribute']) !== $step['value'])) {
                    $ok = false;
                    break;
                }

                $current = $current->parentNode;
            }

            if ($ok) {
                return true;
            }
        }

        return false;
    }

    /**
     * Remove every attribute, then write back the ones the variant allows with
     * their validated values. Returns false when a required attribute is missing.
     *
     * @param  array<string, mixed>  $variant
     */
    private function rebuildAttributes(object $node, string $name, array $variant, ?string $wrapperRatio): bool
    {
        $raw = [];
        foreach (iterator_to_array($node->attributes ?? []) as $attribute) {
            $attributeName = strtolower($attribute->nodeName);
            $raw[$attributeName] ??= (string) $attribute->value;
            $node->removeAttributeNode($attribute);
        }

        $out = [];
        foreach ($variant['attributes'] as $attribute => $type) {
            if (! array_key_exists($attribute, $raw)) {
                continue;
            }

            $value = $this->attributes->validate($type, $raw[$attribute]);
            if ($value !== null) {
                $out[$attribute] = $value;
            }
        }

        if (isset($out['href'])) {
            $out['href'] = $this->attributes->prefixFragment($out['href']);
        }

        foreach ($variant['set'] as $attribute => $value) {
            $out[$attribute] = (string) $value;
        }

        $style = $this->buildStyle($node, $name, $variant, $raw['style'] ?? '', $wrapperRatio, $out);

        foreach ($variant['derive'] as $rule) {
            $key = $out[$rule['from']] ?? '*';

            foreach (($rule['attributes'][$key] ?? $rule['attributes']['*'] ?? []) as $attribute => $value) {
                if ($value === null) {
                    unset($out[$attribute]);
                } else {
                    $out[$attribute] = (string) $value;
                }
            }

            foreach (($rule['style'][$key] ?? $rule['style']['*'] ?? []) as $property => $value) {
                $this->forceDeclaration($style, $variant['style'][$property] ?? null, $property, $value);
            }
        }

        foreach ($variant['forceStyle'] as $property => $value) {
            $this->forceDeclaration($style, $variant['style'][$property] ?? null, $property, $value);
        }

        if (! $style->isEmpty()) {
            $out['style'] = $style->css();
        }

        foreach ($variant['required'] as $attribute) {
            if (! isset($out[$attribute]) || $out[$attribute] === '') {
                return false;
            }
        }

        // Keep the order the attributes arrived in; new ones go last.
        foreach (array_keys($raw) as $attribute) {
            if (array_key_exists($attribute, $out)) {
                $node->setAttribute($attribute, $out[$attribute]);
                unset($out[$attribute]);
            }
        }
        foreach ($out as $attribute => $value) {
            $node->setAttribute($attribute, $value);
        }

        return true;
    }

    /**
     * @param  array<string, mixed>  $variant
     * @param  array<string, string>  $out  validated attributes; data-crop is removed here when the crop does not hold
     */
    private function buildStyle(object $node, string $name, array $variant, string $rawStyle, ?string $wrapperRatio, array &$out): Style
    {
        // Crop wrapper: its own allowed styles plus the recomputed aspect-ratio.
        if ($wrapperRatio !== null) {
            $types = $variant['style'] + $this->manifest->cropStyles('wrapperStyle');
            $style = $this->values->style($rawStyle, $types);
            $this->forceDeclaration($style, $types['aspect-ratio'] ?? null, 'aspect-ratio', $wrapperRatio);

            return $style;
        }

        // Cropped image: nothing but the three recomputed declarations.
        if ($name === 'img' && $this->crops->contains($node)) {
            [$crop, $width, $height] = $this->crops[$node];
            $types = $this->manifest->cropStyles('imageStyle');
            $style = $this->values->style($rawStyle, $types);
            $derived = $crop->imageStyle($width, $height);
            $style->only(array_keys($derived));

            foreach ($derived as $property => $value) {
                $this->forceDeclaration($style, $types[$property] ?? null, $property, $value);
            }

            $out['data-crop'] = $crop->attribute();

            return $style;
        }

        // An image whose crop was not confirmed by a wrapper is shown uncropped.
        unset($out['data-crop']);

        return $this->values->style($rawStyle, $variant['style']);
    }

    /** @param array<string, mixed>|null $type */
    private function forceDeclaration(Style $style, ?array $type, string $property, ?string $value): void
    {
        $parsed = $value === null || $type === null ? null : $this->values->parse($type, $value);

        if ($parsed === null) {
            $style->remove($property);
        } else {
            $style->set($property, $parsed);
        }
    }

    /** @param array<string, mixed> $variant */
    private function isCropWrapper(string $name, array $variant): bool
    {
        return $name === $this->manifest->cropWrapperElement()
            && ($variant['match']['class']['hasToken'] ?? null) === $this->manifest->cropWrapperClass();
    }

    /**
     * Check the crop of the image inside a wrapper. Returns the wrapper's
     * aspect-ratio, or null when there is no valid cropped image in it.
     */
    private function resolveCrop(object $wrapper): ?string
    {
        $image = null;

        foreach (self::children($wrapper) as $child) {
            if ($child->nodeType !== XML_ELEMENT_NODE) {
                continue;
            }
            if ($image !== null || strtolower($child->nodeName) !== 'img') {
                return null;
            }
            $image = $child;
        }

        if ($image === null || ! $image->hasAttribute('data-crop')) {
            return null;
        }

        $crop = $this->attributes->crop((string) $image->getAttribute('data-crop'));
        $size = ['type' => 'integer', 'min' => 1, 'max' => 100000];
        $width = $this->attributes->validate($size, (string) $image->getAttribute('width'));
        $height = $this->attributes->validate($size, (string) $image->getAttribute('height'));

        if ($crop === null || $width === null || $height === null) {
            return null;
        }

        $this->crops[$image] = [$crop, (int) $width, (int) $height];

        return $crop->aspectRatio((int) $width, (int) $height);
    }

    /**
     * Bring a table to the one shape the format allows: optional caption,
     * optional colgroup, one tbody holding every row. Returns false when the
     * table has no rows.
     */
    private function restructureTable(object $table): bool
    {
        $caption = null;
        $colgroup = null;
        $rows = ['thead' => [], 'tbody' => [], 'tfoot' => []];

        foreach (self::children($table) as $child) {
            $childName = $child->nodeType === XML_ELEMENT_NODE ? strtolower($child->nodeName) : '';

            if ($childName === 'caption') {
                $caption ??= $child;
            } elseif ($childName === 'colgroup') {
                $colgroup ??= $child;
            } elseif ($childName === 'tr') {
                $rows['tbody'][] = $child;
            } elseif (isset($rows[$childName])) {
                foreach (self::children($child) as $row) {
                    if ($row->nodeType === XML_ELEMENT_NODE && strtolower($row->nodeName) === 'tr') {
                        $rows[$childName][] = $row;
                    }
                }
            }
        }

        $rows = [...$rows['thead'], ...$rows['tbody'], ...$rows['tfoot']];
        if ($rows === []) {
            return false;
        }

        foreach (self::children($table) as $child) {
            $table->removeChild($child);
        }

        if ($caption !== null) {
            $table->appendChild($caption);
        }
        if ($colgroup !== null) {
            $table->appendChild($colgroup);
        }

        $body = $table->ownerDocument->createElement('tbody');
        $table->appendChild($body);
        foreach ($rows as $row) {
            $body->appendChild($row);
        }

        return true;
    }

    private static function rename(object $node, string $name): object
    {
        $replacement = $node->ownerDocument->createElement($name);
        foreach (self::children($node) as $child) {
            $replacement->appendChild($child);
        }
        $node->parentNode->replaceChild($replacement, $node);

        return $replacement;
    }

    /** @return list<object> */
    private static function children(object $node): array
    {
        return $node->childNodes === null ? [] : iterator_to_array($node->childNodes, false);
    }

    private static function remove(object $node): void
    {
        $node->parentNode?->removeChild($node);
    }

    private static function hasElementChild(object $node, string $name): bool
    {
        foreach (self::children($node) as $child) {
            if ($child->nodeType === XML_ELEMENT_NODE && strtolower($child->nodeName) === $name) {
                return true;
            }
        }

        return false;
    }

    private static function hasToken(string $list, string $token): bool
    {
        return $token !== '' && in_array($token, preg_split('/\s+/', trim($list), -1, PREG_SPLIT_NO_EMPTY) ?: [], true);
    }
}
