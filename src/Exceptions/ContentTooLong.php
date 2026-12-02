<?php

declare(strict_types=1);

namespace Kodex\Editor\Exceptions;

use InvalidArgumentException;

/** Thrown instead of cutting content that is longer than the configured maximum. */
final class ContentTooLong extends InvalidArgumentException
{
    public function __construct(public readonly int $length, public readonly int $maximum)
    {
        parent::__construct("Kodex content is {$length} bytes long; the configured maximum is {$maximum}.");
    }
}
