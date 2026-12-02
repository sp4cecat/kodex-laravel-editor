<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Routes
    |--------------------------------------------------------------------------
    |
    | The package registers three routes under this prefix:
    |
    |   POST /kodex/uploads   stores an image pasted or dropped into the editor
    |   GET  /kodex/fonts     the web-font catalogue for the font menu
    |   POST /kodex/pdf       turns editor content into a PDF
    |
    | The middleware below applies to all three. By default they require a
    | signed-in user: nobody can upload a file, or make your server fetch a
    | font list or render a PDF, without being authenticated. Change "auth" to
    | the guard your editors use (for example "auth:admin"), and only remove it
    | if you put your own access control in its place.
    |
    | Set "enabled" to false to register no routes at all.
    |
    */

    'routes' => [
        'enabled' => true,
        'prefix' => 'kodex',
        'middleware' => ['web', 'auth'],
    ],

    /*
    |--------------------------------------------------------------------------
    | Uploads
    |--------------------------------------------------------------------------
    |
    | Where images go and what is accepted. These are the defaults; a form
    | field can narrow them (see KodexEditor::disk(), ::directory(), …). The
    | browser never chooses the disk or the folder: the server puts them in a
    | signed, expiring "upload policy" that the editor sends back untouched.
    |
    | "max_size" is in kilobytes. "mimes" are checked against the file's real
    | content, not its name. SVG is never accepted, whatever this list says,
    | because an SVG file can carry scripts.
    |
    | "max_dimension" is the longest side accepted, in pixels. "policy_ttl" is
    | how long an upload policy stays valid, in minutes: it has to outlive the
    | time someone keeps an edit form open.
    |
    | "throttle" is "attempts,minutes" per user for the upload route.
    |
    */

    'uploads' => [
        'disk' => env('KODEX_UPLOAD_DISK', 'public'),
        'directory' => 'kodex',
        'max_size' => 10240,
        'mimes' => ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/avif'],
        'max_dimension' => 12000,
        'policy_ttl' => 720,
        'throttle' => '60,1',
    ],

    /*
    |--------------------------------------------------------------------------
    | Your site's stylesheets
    |--------------------------------------------------------------------------
    |
    | The public stylesheets of the site the content will appear on. The editor
    | loads them into its editing area, so text looks the same while writing as
    | it does when published, and the PDF export uses them too.
    |
    | Each entry is a URL ("/css/site.css", "https://…") or a Vite entry point
    | ("resources/css/site.css"), which is resolved through the Vite manifest.
    |
    | "body_class" is added to the editing area and to rendered content, for
    | sites whose typography hangs off a class such as "prose".
    |
    */

    'content_css' => [],

    'body_class' => '',

    /*
    |--------------------------------------------------------------------------
    | Sanitiser
    |--------------------------------------------------------------------------
    |
    | Everything saved through the KodexHtml cast, the Filament field or
    | <x-kodex::content> is reduced to the Kodex content format. These are the
    | few choices that are yours:
    |
    | allowed_classes    class names content may carry (your named styles, for
    |                    example "lead" or "badge"). Any other class is removed.
    | embed_hosts        hosts a media embed (iframe) may point at, https only.
    | allow_data_images  keep images embedded as data: URLs. Off by default:
    |                    they bloat the HTML and bypass the upload checks.
    | anchor_id_prefix   added to the ids of anchors (and to links pointing at
    |                    them), for pages where content ids could collide with
    |                    your own. '' adds nothing.
    | max_input_length   the longest HTML accepted, in bytes. Longer content is
    |                    rejected with an exception, never silently cut.
    |
    */

    'sanitizer' => [
        'allowed_classes' => [],
        'embed_hosts' => ['www.youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com'],
        'allow_data_images' => false,
        'anchor_id_prefix' => '',
        'max_input_length' => 1_000_000,
    ],

    /*
    |--------------------------------------------------------------------------
    | Rendering content
    |--------------------------------------------------------------------------
    |
    | <x-kodex::content> needs the small content stylesheet and the web fonts
    | the content uses. "styles" says where the <link> tags go:
    |
    |   "inline"  right before the first piece of content on the page (works
    |             with any layout; this is the default)
    |   "stack"   pushed onto the Blade stack named in "stack", for layouts
    |             that have @stack('styles') in their <head>
    |   "manual"  nowhere: put @kodexStyles in your layout's <head> yourself
    |
    */

    'render' => [
        'styles' => 'inline',
        'stack' => 'styles',
    ],

    /*
    |--------------------------------------------------------------------------
    | Web fonts
    |--------------------------------------------------------------------------
    |
    | Where the editor's "more fonts" list and the font stylesheets come from.
    |
    |   "bunny"   fonts.bunny.net — no API key, no tracking
    |   "google"  Google Fonts — needs services.google_fonts.key for the list
    |   null      no web fonts
    |
    | The family list is fetched by your server and cached for "cache_ttl"
    | seconds, so browsers only talk to the provider for fonts that are used.
    |
    */

    'fonts' => [
        'provider' => env('KODEX_FONT_PROVIDER', 'bunny'),
        'cache_ttl' => 86400,
        'cache_store' => null,
    ],

    /*
    |--------------------------------------------------------------------------
    | PDF export
    |--------------------------------------------------------------------------
    |
    | null       no server-side PDF. The route answers 501 and the editor uses
    |            the browser's print dialog instead.
    | "chrome"   headless Chrome through spatie/laravel-pdf and chrome-php/chrome.
    |            The output matches what the browser shows. Needs a Chrome or
    |            Chromium binary on the server.
    | "dompdf"   dompdf/dompdf, pure PHP. Basic: no web fonts, no crops, limited
    |            CSS. Embeds and videos become links.
    |
    | Whatever the driver, only sanitised content is rendered, scripts are off,
    | and the renderer may only fetch from your own APP_URL, the hosts of your
    | content_css, the font provider, and the extra "allowed_hosts" you list
    | here (for example the CDN your uploads are served from).
    |
    */

    'pdf' => [
        'driver' => env('KODEX_PDF_DRIVER'),
        'allowed_hosts' => [],
        'format' => 'a4',
        'margins' => [18, 16, 18, 16], // top, right, bottom, left, in millimetres
        'max_input_length' => null,    // defaults to sanitizer.max_input_length
        'throttle' => '10,1',
        'chrome' => [
            'binary' => env('KODEX_CHROME_BINARY'),
            'no_sandbox' => env('KODEX_CHROME_NO_SANDBOX', false),
            'timeout' => 30000,
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Editor defaults
    |--------------------------------------------------------------------------
    |
    | Options passed to the editor in the browser unless a field or page sets
    | its own. null leaves the editor's built-in default in place. The names
    | are the editor's own (see KodexOptions in the JavaScript package).
    |
    */

    'editor' => [
        'toolbar' => null,            // layout string, or false to hide the toolbar
        'menubar' => null,            // true, false, or "file edit view insert format table tools help"
        'statusbar' => null,
        'mode' => null,               // "frame" (isolated, uses content_css) or "inline"
        'height' => null,             // pixels or "auto"
        'minHeight' => null,
        'maxHeight' => null,
        'placeholder' => null,
        'collapsedSelectionScope' => null, // "block" or "caret"
        'fontSizeUnit' => null,       // "px", "pt", "rem", "em" or "%"
        'theme' => null,              // "light", "dark" or "auto"
        'strings' => [],              // translations, keyed by the English text
        'lang' => null,
        'dir' => null,
    ],

];
