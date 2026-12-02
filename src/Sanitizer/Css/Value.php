<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer\Css;

/**
 * A validated CSS value. The only way a value reaches the output is through
 * css(), which builds the text from typed parts — never from the input string.
 */
interface Value
{
    public function css(): string;
}
