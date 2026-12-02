<?php

declare(strict_types=1);

namespace Kodex\Editor\Nova\Http;

use Closure;
use Illuminate\Http\Request;
use Kodex\Editor\Nova\KodexDocuments;
use Laravel\Nova\Nova;
use Symfony\Component\HttpFoundation\Response;

/**
 * Only users who may use Nova, and may see the Documents tool, reach its pages
 * and API. The Nova check is repeated here on purpose: these routes must stay
 * closed even if they are ever registered with a thinner middleware stack.
 */
final class AuthorizeDocuments
{
    public function handle(Request $request, Closure $next): Response
    {
        $tool = collect(Nova::registeredTools())->first(fn ($tool) => $tool instanceof KodexDocuments);

        if ($tool === null) {
            abort(404);
        }

        if ($request->user() === null) {
            abort(401);
        }

        if (! Nova::check($request) || ! $tool->authorize($request)) {
            abort(403);
        }

        return $next($request);
    }
}
