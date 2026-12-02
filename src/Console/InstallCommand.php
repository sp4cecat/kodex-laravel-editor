<?php

declare(strict_types=1);

namespace Kodex\Editor\Console;

use Illuminate\Console\Command;

final class InstallCommand extends Command
{
    protected $signature = 'kodex:install {--force : Overwrite files that were published before}';

    protected $description = 'Publish Kodex Editor configuration and assets';

    public function handle(): int
    {
        $force = (bool) $this->option('force');

        $this->callSilently('vendor:publish', ['--tag' => 'kodex-config', '--force' => $force]);
        $this->components->info('Published config/kodex.php');

        $this->callSilently('vendor:publish', ['--tag' => 'kodex-assets', '--force' => true]);
        $this->components->info('Published public/vendor/kodex');

        if (class_exists(\Filament\Support\Facades\FilamentAsset::class)) {
            $this->call('filament:assets');
        }

        $this->newLine();
        $this->line('Next steps:');
        $this->components->bulletList([
            'In config/kodex.php, list your site\'s public stylesheets under "content_css" so the editor shows content as the site does.',
            'List the class names content may use under "sanitizer.allowed_classes".',
            'Check "routes.middleware": uploads, the font list and PDF export require a signed-in user by default.',
            'Uploads go to the "'.config('kodex.uploads.disk', 'public').'" disk. For the public disk, run: php artisan storage:link',
            'Cast your content columns: protected function casts(): array { return [\'body\' => \Kodex\Editor\Casts\KodexHtml::class]; }',
            'Show content with <x-kodex::content :html="$post->body" />.',
            'Run this command again after updating the package, so published assets stay current.',
        ]);

        return self::SUCCESS;
    }
}
