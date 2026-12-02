<?php

declare(strict_types=1);

namespace Kodex\Editor\Uploads;

use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Crypt;

/**
 * What one editor instance may upload, and where it goes. The server issues it
 * as an encrypted, authenticated string (Laravel's encrypter); the browser
 * sends it back with each file. The upload route reads disk, folder and limits
 * from it and from nowhere else, so nothing the client says is trusted.
 */
final readonly class UploadPolicy
{
    /** MIME types that can ever be accepted, with the extension files are stored under. SVG is deliberately absent. */
    public const IMAGE_TYPES = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/gif' => 'gif',
        'image/webp' => 'webp',
        'image/avif' => 'avif',
    ];

    private const PURPOSE = 'kodex-upload-v1';

    /** @param list<string> $mimes */
    public function __construct(
        public string $disk,
        public string $directory,
        public int $maxKb,
        public array $mimes,
        public int $expiresAt,
        public ?string $subject = null,
    ) {
    }

    /**
     * Issue a policy for the signed-in user. Arguments left null come from config/kodex.php.
     *
     * @param  list<string>|null  $mimes
     * @param  int|null  $ttl  minutes the policy stays valid
     */
    public static function issue(?string $disk = null, ?string $directory = null, ?int $maxKb = null, ?array $mimes = null, ?int $ttl = null): string
    {
        $config = (array) config('kodex.uploads', []);

        $policy = new self(
            disk: $disk ?? (string) ($config['disk'] ?? 'public'),
            directory: self::cleanDirectory($directory ?? (string) ($config['directory'] ?? 'kodex')),
            maxKb: max(1, $maxKb ?? (int) ($config['max_size'] ?? 10240)),
            mimes: self::cleanMimes($mimes ?? (array) ($config['mimes'] ?? array_keys(self::IMAGE_TYPES))),
            expiresAt: now()->addMinutes(max(1, $ttl ?? (int) ($config['policy_ttl'] ?? 720)))->getTimestamp(),
            subject: Auth::id() === null ? null : (string) Auth::id(),
        );

        return Crypt::encryptString(json_encode([
            'p' => self::PURPOSE,
            'disk' => $policy->disk,
            'dir' => $policy->directory,
            'max' => $policy->maxKb,
            'mimes' => $policy->mimes,
            'exp' => $policy->expiresAt,
            'sub' => $policy->subject,
        ], JSON_THROW_ON_ERROR));
    }

    /** @throws InvalidUploadPolicy */
    public static function verify(mixed $token): self
    {
        if (! is_string($token) || $token === '') {
            throw new InvalidUploadPolicy('No upload policy was sent.');
        }

        try {
            $data = json_decode(Crypt::decryptString($token), true, 8, JSON_THROW_ON_ERROR);
        } catch (DecryptException|\JsonException) {
            throw new InvalidUploadPolicy('The upload policy is not valid.');
        }

        if (! is_array($data) || ($data['p'] ?? null) !== self::PURPOSE
            || ! is_string($data['disk'] ?? null) || ! is_string($data['dir'] ?? null)
            || ! is_int($data['max'] ?? null) || ! is_array($data['mimes'] ?? null) || ! is_int($data['exp'] ?? null)) {
            throw new InvalidUploadPolicy('The upload policy is not valid.');
        }

        if ($data['exp'] < now()->getTimestamp()) {
            throw new InvalidUploadPolicy('The upload policy has expired. Reload the page and try again.');
        }

        return new self(
            disk: $data['disk'],
            directory: self::cleanDirectory($data['dir']),
            maxKb: max(1, $data['max']),
            mimes: self::cleanMimes($data['mimes']),
            expiresAt: $data['exp'],
            subject: isset($data['sub']) ? (string) $data['sub'] : null,
        );
    }

    /** True when the policy was issued to this user (or to nobody in particular). */
    public function belongsTo(mixed $userId): bool
    {
        return $this->subject === null || ($userId !== null && $this->subject === (string) $userId);
    }

    /** @return list<string> */
    private static function cleanMimes(array $mimes): array
    {
        return array_values(array_intersect(array_keys(self::IMAGE_TYPES), array_map(fn ($m) => strtolower((string) $m), $mimes)));
    }

    private static function cleanDirectory(string $directory): string
    {
        $segments = [];
        foreach (explode('/', str_replace('\\', '/', $directory)) as $segment) {
            // Only plain names: no "..", no hidden files, nothing a filesystem could read as special.
            if ($segment !== '' && preg_match('/^[A-Za-z0-9][A-Za-z0-9._-]*$/', $segment) && ! str_contains($segment, '..')) {
                $segments[] = $segment;
            }
        }

        return implode('/', $segments);
    }
}
