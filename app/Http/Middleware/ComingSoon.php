<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ComingSoon
{
    public function handle(Request $request, Closure $next): Response
    {
        if (! config('site.coming_soon')) {
            return $next($request);
        }

        if ($this->allowsThrough($request)) {
            return $next($request);
        }

        return response()
            ->view('coming-soon')
            ->header('Cache-Control', 'no-cache, private');
    }

    private function allowsThrough(Request $request): bool
    {
        if (! $request->isMethod('GET') && ! $request->isMethod('HEAD')) {
            return true;
        }

        if ($request->is('up', 'uskoro', 'admin', 'admin/*', 'coming-soon', 'coming-soon/*')) {
            return true;
        }

        if (app()->environment('local') && ($request->is('build/*') || $request->is('@vite/*'))) {
            return true;
        }

        $previewKey = config('site.coming_soon_preview_key');
        if (is_string($previewKey) && $previewKey !== '' && $request->query('preview') === $previewKey) {
            $request->session()->put('site_preview_bypass', true);
        }

        if ($request->session()->get('site_preview_bypass')) {
            return true;
        }

        return false;
    }
}