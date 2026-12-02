<?php

declare(strict_types=1);

namespace Kodex\Editor;

use Kodex\Editor\Console\InstallCommand;
use Kodex\Editor\Fonts\FontCatalogue;
use Kodex\Editor\Http\Controllers\AssetController;
use Kodex\Editor\Nova\Http\AuthorizeDocuments;
use Kodex\Editor\Nova\KodexDocuments;
use Kodex\Editor\Pdf\PdfManager;
use Kodex\Editor\Rendering\ContentStyles;
use Kodex\Editor\Sanitizer\Sanitizer;
use Kodex\Editor\Sanitizer\SanitizerOptions;
use Illuminate\Contracts\Cache\Factory as CacheFactory;
use Illuminate\Http\Client\Factory as HttpFactory;
use Illuminate\Support\Facades\Blade;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;

final class KodexServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->mergeConfigFrom(__DIR__.'/../config/kodex.php', 'kodex');

        $this->app->singleton(Sanitizer::class, fn ($app) => new Sanitizer(
            SanitizerOptions::fromConfig((array) $app['config']->get('kodex.sanitizer', [])),
        ));

        $this->app->singleton(FontCatalogue::class, fn ($app) => new FontCatalogue(
            $app->make(HttpFactory::class),
            $app->make(CacheFactory::class),
            $app['config']->get('kodex.fonts.provider'),
            (int) $app['config']->get('kodex.fonts.cache_ttl', 86400),
            $app['config']->get('kodex.fonts.cache_store'),
            $app['config']->get('services.google_fonts.key'),
        ));

        $this->app->singleton(PdfManager::class, fn ($app) => new PdfManager($app));

        // One per request: it remembers which stylesheet tags the page already has.
        $this->app->scoped(ContentStyles::class, fn ($app) => new ContentStyles($app->make(FontCatalogue::class)));
    }

    public function boot(): void
    {
        $this->loadViewsFrom(__DIR__.'/../resources/views', 'kodex');
        Blade::componentNamespace('Kodex\\Editor\\View\\Components', 'kodex');
        Blade::directive('kodexStyles', fn () => '<?php echo app(\\'.ContentStyles::class.'::class)->all(); ?>');

        $this->registerRoutes();
        $this->registerFilamentAssets();
        $this->registerNova();

        if ($this->app->runningInConsole()) {
            $this->commands([InstallCommand::class]);

            $this->publishes([__DIR__.'/../config/kodex.php' => config_path('kodex.php')], 'kodex-config');
            $this->publishes([__DIR__.'/../resources/views' => resource_path('views/vendor/kodex')], 'kodex-views');
            // The files a page outside Filament may load by URL. The editor itself reaches
            // the browser through Filament's assets or through your Vite build.
            $this->publishes([
                __DIR__.'/../dist/content.css' => public_path('vendor/kodex/content.css'),
                __DIR__.'/../dist/kodex.css' => public_path('vendor/kodex/kodex.css'),
                __DIR__.'/../dist/docx-import.js' => public_path('vendor/kodex/docx-import.js'),
                __DIR__.'/../dist/docx-export.js' => public_path('vendor/kodex/docx-export.js'),
            ], 'kodex-assets');
            // Only for the Kodex Documents tool in Nova; the field needs no table.
            $this->publishesMigrations([__DIR__.'/../database/migrations' => database_path('migrations')], 'kodex-documents-migration');
        }
    }

    private function registerRoutes(): void
    {
        if (! config('kodex.routes.enabled', true) || $this->app->routesAreCached()) {
            return;
        }

        $prefix = trim((string) config('kodex.routes.prefix', 'kodex'), '/');

        Route::middleware((array) config('kodex.routes.middleware', ['web', 'auth']))
            ->prefix($prefix)
            ->name('kodex.')
            ->group(__DIR__.'/../routes/kodex.php');

        // The editor's built files. Static and public, so no session or sign-in middleware.
        Route::get($prefix.'/assets/{path}', AssetController::class)
            ->where('path', '[A-Za-z0-9_./-]+')
            ->name('kodex.asset');
    }

    /**
     * Laravel Nova is optional. When it is installed: load the small script that registers the field's and
     * the tool's components (the editor itself is fetched on demand), and the Documents tool's routes.
     */
    private function registerNova(): void
    {
        if (! class_exists(\Laravel\Nova\Nova::class)) {
            return;
        }

        \Laravel\Nova\Nova::serving(function (): void {
            $dist = __DIR__.'/../dist/nova';

            if (is_file($dist.'/kodex-nova.js')) {
                \Laravel\Nova\Nova::script('kodex-nova', $dist.'/kodex-nova.js');
                \Laravel\Nova\Nova::style('kodex-nova', $dist.'/kodex-nova.css');
            }
        });

        $this->app->booted(function (): void {
            if ($this->app->routesAreCached()) {
                return;
            }

            // "nova:api" is Nova's full stack: its session middleware, sign-in, and the "viewNova" gate that
            // decides who may use Nova at all. ("nova.auth" on its own only checks that somebody is signed in,
            // which would let any user of the application in.) The tool's own canSee rule comes last.
            $middleware = ['nova:api', AuthorizeDocuments::class];

            \Laravel\Nova\Nova::router($middleware, KodexDocuments::PATH)->group(function (): void {
                // One page component shows the list or the editor, depending on the address.
                Route::get('/', fn () => inertia('KodexDocuments', ['documentId' => null, 'creating' => false]));
                Route::get('/new', fn () => inertia('KodexDocuments', ['documentId' => null, 'creating' => true]));
                Route::get('/{document}', fn (int $document) => inertia('KodexDocuments', ['documentId' => $document, 'creating' => false]))
                    ->whereNumber('document');
            });

            Route::middleware($middleware)
                ->prefix('nova-vendor/'.KodexDocuments::PATH)
                ->group(__DIR__.'/../routes/nova-documents.php');
        });
    }

    /**
     * Filament is optional. When it is installed, hand it the editor's files so
     * `php artisan filament:assets` publishes them and the field can load them.
     */
    private function registerFilamentAssets(): void
    {
        if (! class_exists(\Filament\Support\Facades\FilamentAsset::class)) {
            return;
        }

        $dist = __DIR__.'/../dist';

        \Filament\Support\Facades\FilamentAsset::register([
            \Filament\Support\Assets\AlpineComponent::make('kodex-editor', $dist.'/filament/kodex-editor.js'),
            \Filament\Support\Assets\Css::make('kodex-editor', $dist.'/kodex.css')->loadedOnRequest(),
            \Filament\Support\Assets\Js::make('kodex-docx-import', $dist.'/docx-import.js')->loadedOnRequest(),
            \Filament\Support\Assets\Js::make('kodex-docx-export', $dist.'/docx-export.js')->loadedOnRequest(),
        ], Kodex::PACKAGE);
    }
}
