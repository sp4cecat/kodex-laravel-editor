<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/** A list of family names, each already checked against the strict name pattern. */
final readonly class FontFamily implements Value
{
    /**
     * @param  list<string>  $names
     * @param  list<string>  $generic  lower-case generic family names, written unquoted
     */
    public function __construct(public array $names, private array $generic, private string $unquotedPattern)
    {
    }

    public function css(): string
    {
        return implode(', ', array_map(
            fn (string $name) => in_array(strtolower($name), $this->generic, true) || preg_match($this->unquotedPattern, $name)
                ? $name
                : '"'.$name.'"',
            $this->names,
        ));
    }
}
