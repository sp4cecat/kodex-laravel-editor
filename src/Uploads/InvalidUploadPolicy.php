<?php

declare(strict_types=1);

namespace Kodex\Editor\Uploads;

use RuntimeException;

/** The upload policy is missing, forged, expired or issued to someone else. */
final class InvalidUploadPolicy extends RuntimeException
{
}
