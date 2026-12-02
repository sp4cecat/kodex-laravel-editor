<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

use Kodex\Editor\Sanitizer\Css\Style;
use Symfony\Component\HtmlSanitizer\HtmlSanitizerConfig;
use Symfony\Component\HtmlSanitizer\Visitor\AttributeSanitizer\AttributeSanitizerInterface;

/**
 * The last gate. symfony/html-sanitizer calls this for every attribute it is
 * about to write, without any context, so it checks the value against every
 * variant the element has in the manifest. The DomNormalizer has already
 * produced values that pass unchanged; this makes sure that nothing reaches
 * the output unvalidated even if that pass missed something.
 */
final class ManifestAttributeSanitizer implements AttributeSanitizerInterface
{
    public function __construct(
        private Manifest $manifest,
        private AttributeValidator $attributes,
        private ValueParser $values,
    ) {
    }

    public function getSupportedElements(): ?array
    {
        return null;
    }

    public function getSupportedAttributes(): ?array
    {
        return null;
    }

    public function sanitizeAttribute(string $element, string $attribute, string $value, HtmlSanitizerConfig $config): ?string
    {
        if (! $this->manifest->hasElement($element)) {
            return null;
        }

        if ($attribute === 'style') {
            return $this->style($element, $value);
        }

        $fallback = null;

        foreach ($this->manifest->variants($element) as $variant) {
            if (! isset($variant['attributes'][$attribute])) {
                continue;
            }

            $result = $this->attributes->validate($variant['attributes'][$attribute], $value);
            if ($result === $value) {
                return $result;
            }

            $fallback ??= $result;
        }

        return $fallback;
    }

    private function style(string $element, string $raw): ?string
    {
        $candidates = [];
        foreach ($this->manifest->variants($element) as $variant) {
            $candidates[] = $variant['style'];
        }
        if ($element === 'img') {
            $candidates[] = $this->manifest->cropStyles('imageStyle');
        }
        if ($element === $this->manifest->cropWrapperElement()) {
            $candidates[] = $this->manifest->cropStyles('wrapperStyle');
        }

        $style = new Style();

        foreach ($this->values->declarations($raw) as [$property, $value]) {
            $fallback = null;
            $exact = null;

            foreach ($candidates as $types) {
                if (! isset($types[$property])) {
                    continue;
                }

                $parsed = $this->values->parse($types[$property], $value);
                if ($parsed === null) {
                    continue;
                }

                // Prefer the reading that leaves the value as it is.
                if ($parsed->css() === $value) {
                    $exact = $parsed;
                    break;
                }

                $fallback ??= $parsed;
            }

            if (($exact ?? $fallback) !== null) {
                $style->set($property, $exact ?? $fallback);
            }
        }

        return $style->isEmpty() ? null : $style->css();
    }
}
