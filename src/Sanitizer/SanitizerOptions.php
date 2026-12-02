<?php

declare(strict_types=1);

namespace Kodex\Editor\Sanitizer;

/** The integrator's choices; everything else is fixed by the manifest. */
final readonly class SanitizerOptions
{
    public const DEFAULT_EMBED_HOSTS = ['www.youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com'];

    public const DEFAULT_MAX_INPUT_LENGTH = 1_000_000;

    /**
     * @param  list<string>  $allowedClasses  class names content may carry
     * @param  list<string>  $embedHosts  hosts an embedded iframe may point at
     * @param  bool  $allowDataImages  keep data:image/…;base64 sources
     * @param  string  $anchorIdPrefix  prefix added to anchor ids (and to #fragment links)
     * @param  int  $maxInputLength  longest input accepted, in bytes; longer input is rejected, not cut
     */
    public function __construct(
        public array $allowedClasses = [],
        public array $embedHosts = self::DEFAULT_EMBED_HOSTS,
        public bool $allowDataImages = false,
        public string $anchorIdPrefix = '',
        public int $maxInputLength = self::DEFAULT_MAX_INPUT_LENGTH,
    ) {
    }

    /** @param array<string, mixed> $config the "sanitizer" section of config/kodex.php */
    public static function fromConfig(array $config): self
    {
        $prefix = (string) ($config['anchor_id_prefix'] ?? '');

        return new self(
            allowedClasses: array_values(array_filter(array_map('strval', (array) ($config['allowed_classes'] ?? [])), fn ($c) => $c !== '' && ! preg_match('/\s/', $c))),
            embedHosts: array_values(array_map(fn ($host) => strtolower((string) $host), (array) ($config['embed_hosts'] ?? self::DEFAULT_EMBED_HOSTS))),
            allowDataImages: (bool) ($config['allow_data_images'] ?? false),
            // A prefix is only useful if it is itself a valid start of an id.
            anchorIdPrefix: preg_match('/^[A-Za-z_][A-Za-z0-9_:.-]{0,39}$/', $prefix) ? $prefix : '',
            maxInputLength: max(1, (int) ($config['max_input_length'] ?? self::DEFAULT_MAX_INPUT_LENGTH)),
        );
    }
}
