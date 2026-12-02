<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/**
 * Splits a style attribute into raw declarations. Nothing here is trusted: the
 * pieces are only candidates for ValueParser, which accepts a value when the
 * whole of it matches one of the manifest's types.
 */
final class StyleParser
{
    private const MAX_STYLE_LENGTH = 8000;

    private const MAX_VALUE_LENGTH = 400;

    /** @param list<string> $forbidden lower-case strings that reject a declaration wherever they appear in its value */
    public function __construct(private array $forbidden)
    {
    }

    /**
     * @return list<array{0: string, 1: string}> property (lower-case) and trimmed value, in source order
     */
    public function declarations(string $style): array
    {
        if ($style === '' || strlen($style) > self::MAX_STYLE_LENGTH) {
            return [];
        }

        $declarations = [];

        foreach ($this->split($style) as $chunk) {
            $colon = strpos($chunk, ':');
            if ($colon === false) {
                continue;
            }

            $property = strtolower(trim(substr($chunk, 0, $colon)));
            $value = trim(substr($chunk, $colon + 1));

            if (! preg_match('/^[a-z][a-z-]{0,39}$/', $property) || $value === '' || strlen($value) > self::MAX_VALUE_LENGTH) {
                continue;
            }

            if ($this->isForbidden($value)) {
                continue;
            }

            $declarations[] = [$property, $value];
        }

        return $declarations;
    }

    public function isForbidden(string $value): bool
    {
        // Control characters have no place in any value this format allows.
        if (preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $value)) {
            return true;
        }

        $lower = strtolower($value);
        foreach ($this->forbidden as $needle) {
            if (str_contains($lower, $needle)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Cut at semicolons that are outside quotes and parentheses. A semicolon
     * inside either stays in its value, which is then rejected as forbidden.
     *
     * @return list<string>
     */
    private function split(string $style): array
    {
        $chunks = [];
        $current = '';
        $quote = null;
        $depth = 0;
        $length = strlen($style);

        for ($i = 0; $i < $length; $i++) {
            $char = $style[$i];

            if ($quote !== null) {
                if ($char === $quote) {
                    $quote = null;
                }
                $current .= $char;

                continue;
            }

            if ($char === '"' || $char === "'") {
                $quote = $char;
            } elseif ($char === '(') {
                $depth++;
            } elseif ($char === ')') {
                $depth = max(0, $depth - 1);
            } elseif ($char === ';' && $depth === 0) {
                $chunks[] = $current;
                $current = '';

                continue;
            }

            $current .= $char;
        }

        $chunks[] = $current;

        return $chunks;
    }
}
