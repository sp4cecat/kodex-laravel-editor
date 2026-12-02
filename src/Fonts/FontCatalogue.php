<?php

declare(strict_types=1);

namespace Kodex\Editor\Fonts;

use Illuminate\Contracts\Cache\Factory as CacheFactory;
use Illuminate\Http\Client\Factory as HttpFactory;
use RuntimeException;
use Throwable;

/**
 * The web-font provider's family list, fetched by the server, reduced to
 * [{family, category, variants}] and cached. Variants are written "400",
 * "400i", "700", "700i", … whatever the provider calls them.
 */
final class FontCatalogue
{
    public const DEFAULT_VARIANTS = ['400', '400i', '700', '700i'];

    private const FAMILY_NAME = '/^[\p{L}\p{N} _-]{1,64}$/u';

    /** @var array<string, array{family: string, category: string, variants: list<string>}>|null families by lower-case name */
    private ?array $index = null;

    public function __construct(
        private HttpFactory $http,
        private CacheFactory $cache,
        private ?string $provider,
        private int $ttl = 86400,
        private ?string $store = null,
        private ?string $googleKey = null,
    ) {
        $this->provider = in_array($provider, ['bunny', 'google'], true) ? $provider : null;
    }

    public function provider(): ?string
    {
        return $this->provider;
    }

    /** False when no provider is set, or Google is chosen without an API key. */
    public function available(): bool
    {
        return $this->provider === 'bunny' || ($this->provider === 'google' && ! empty($this->googleKey));
    }

    /** Hosts a page needs to reach to load the provider's stylesheets and font files. */
    public function hosts(): array
    {
        return match ($this->provider) {
            'bunny' => ['fonts.bunny.net'],
            'google' => ['fonts.googleapis.com', 'fonts.gstatic.com'],
            default => [],
        };
    }

    /**
     * The catalogue, from the cache or freshly fetched. Throws when the
     * provider cannot be reached; the failure is not cached.
     *
     * @return list<array{family: string, category: string, variants: list<string>}>
     */
    public function fetch(): array
    {
        if (! $this->available()) {
            return [];
        }

        return $this->cache->store($this->store)->remember($this->cacheKey(), $this->ttl, fn () => $this->download());
    }

    /**
     * Like fetch(), for callers that must not fail: an unreachable provider
     * gives an empty list, remembered for a few minutes so pages stay fast.
     *
     * @return list<array{family: string, category: string, variants: list<string>}>
     */
    public function families(): array
    {
        if (! $this->available()) {
            return [];
        }

        $store = $this->cache->store($this->store);

        if ($store->has($this->cacheKey().':down')) {
            return [];
        }

        try {
            return $this->fetch();
        } catch (Throwable $e) {
            report($e);
            $store->put($this->cacheKey().':down', true, 300);

            return [];
        }
    }

    /** @return array{family: string, category: string, variants: list<string>}|null */
    public function find(string $family): ?array
    {
        if ($this->index === null) {
            $this->index = [];
            foreach ($this->families() as $entry) {
                $this->index[mb_strtolower($entry['family'])] = $entry;
            }
        }

        return $this->index[mb_strtolower(trim($family))] ?? null;
    }

    public function has(string $family): bool
    {
        return $this->find($family) !== null;
    }

    /**
     * URL of the stylesheet that loads a family. Asks for regular, italic,
     * bold and bold italic unless told otherwise; when the family is in the
     * catalogue, only the variants it really has are requested.
     *
     * @param  list<string>|null  $variants
     */
    public function stylesheetUrl(string $family, ?array $variants = null): ?string
    {
        $family = trim(preg_replace('/\s+/', ' ', $family) ?? '');

        if ($this->provider === null || preg_match(self::FAMILY_NAME, $family) !== 1) {
            return null;
        }

        $variants = array_values(array_filter($variants ?? self::DEFAULT_VARIANTS, fn ($v) => preg_match('/^[1-9]00i?$/', (string) $v) === 1));

        if (($known = $this->find($family)) !== null) {
            $family = $known['family'];
            $variants = array_values(array_intersect($variants, $known['variants'])) ?: array_slice($known['variants'], 0, 1);
        }

        if ($variants === []) {
            $variants = ['400'];
        }

        if ($this->provider === 'bunny') {
            $slug = strtolower(str_replace(' ', '-', $family));

            return 'https://fonts.bunny.net/css?family='.rawurlencode($slug).':'.implode(',', $variants).'&display=swap';
        }

        $name = str_replace('%20', '+', rawurlencode($family));
        $italics = array_filter($variants, fn ($v) => str_ends_with($v, 'i'));

        if ($italics === []) {
            sort($variants);

            return 'https://fonts.googleapis.com/css2?family='.$name.':wght@'.implode(';', $variants).'&display=swap';
        }

        $tuples = array_map(fn ($v) => (str_ends_with($v, 'i') ? '1' : '0').','.rtrim($v, 'i'), $variants);
        sort($tuples);

        return 'https://fonts.googleapis.com/css2?family='.$name.':ital,wght@'.implode(';', $tuples).'&display=swap';
    }

    public function isCached(): bool
    {
        return $this->available() && $this->cache->store($this->store)->has($this->cacheKey());
    }

    public function forget(): void
    {
        $this->index = null;
        $this->cache->store($this->store)->forget($this->cacheKey());
        $this->cache->store($this->store)->forget($this->cacheKey().':down');
    }

    private function cacheKey(): string
    {
        return 'kodex.fonts.'.$this->provider.'.v1';
    }

    /** @return list<array{family: string, category: string, variants: list<string>}> */
    private function download(): array
    {
        $families = $this->provider === 'google' ? $this->downloadGoogle() : $this->downloadBunny();

        usort($families, fn ($a, $b) => strcasecmp($a['family'], $b['family']));

        if ($families === []) {
            throw new RuntimeException('The font provider returned an empty list.');
        }

        return $families;
    }

    /** @return list<array{family: string, category: string, variants: list<string>}> */
    private function downloadBunny(): array
    {
        $list = $this->http->timeout(8)->connectTimeout(4)->acceptJson()->get('https://fonts.bunny.net/list')->throw()->json();
        $families = [];

        foreach (is_array($list) ? $list : [] as $entry) {
            $name = is_array($entry) ? ($entry['familyName'] ?? null) : null;
            if (! is_string($name) || preg_match(self::FAMILY_NAME, $name) !== 1) {
                continue;
            }

            $italic = in_array('italic', (array) ($entry['styles'] ?? []), true);
            $normal = in_array('normal', (array) ($entry['styles'] ?? ['normal']), true);
            $variants = [];

            foreach ((array) ($entry['weights'] ?? [400]) as $weight) {
                $weight = (int) $weight;
                if ($weight < 100 || $weight > 900 || $weight % 100 !== 0) {
                    continue;
                }
                if ($normal) {
                    $variants[] = (string) $weight;
                }
                if ($italic) {
                    $variants[] = $weight.'i';
                }
            }

            if ($variants !== []) {
                $families[] = ['family' => $name, 'category' => self::category($entry['category'] ?? null), 'variants' => $variants];
            }
        }

        return $families;
    }

    /** @return list<array{family: string, category: string, variants: list<string>}> */
    private function downloadGoogle(): array
    {
        $list = $this->http->timeout(8)->connectTimeout(4)->acceptJson()
            ->get('https://www.googleapis.com/webfonts/v1/webfonts', ['key' => $this->googleKey, 'sort' => 'alpha'])
            ->throw()->json('items');
        $families = [];

        foreach (is_array($list) ? $list : [] as $entry) {
            $name = is_array($entry) ? ($entry['family'] ?? null) : null;
            if (! is_string($name) || preg_match(self::FAMILY_NAME, $name) !== 1) {
                continue;
            }

            $variants = [];
            foreach ((array) ($entry['variants'] ?? []) as $variant) {
                $variant = match (true) {
                    $variant === 'regular' => '400',
                    $variant === 'italic' => '400i',
                    default => str_replace('italic', 'i', (string) $variant),
                };
                if (preg_match('/^[1-9]00i?$/', $variant)) {
                    $variants[] = $variant;
                }
            }

            if ($variants !== []) {
                $families[] = ['family' => $name, 'category' => self::category($entry['category'] ?? null), 'variants' => $variants];
            }
        }

        return $families;
    }

    private static function category(mixed $category): string
    {
        $category = is_string($category) ? strtolower($category) : '';

        return in_array($category, ['serif', 'sans-serif', 'display', 'handwriting', 'monospace'], true) ? $category : 'sans-serif';
    }
}
