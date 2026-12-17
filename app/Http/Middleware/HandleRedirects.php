<?php

namespace App\Http\Middleware;

use App\Models\Redirect;
use App\Support\LegacyRedirect;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;
use Symfony\Component\HttpFoundation\Response;

class HandleRedirects
{
    public function handle(Request $request, Closure $next): Response
    {
        $path = '/'.ltrim($request->path(), '/');

        if (! str_starts_with($path, '/admin') && $request->isMethod('GET')) {
            $redirect = $this->redirects()[$path] ?? null;

            if ($redirect) {
                return redirect($redirect['to'], $redirect['status']);
            }
        }

        $response = $next($request);

        if ($response->getStatusCode() !== 404 || (! $request->isMethod('GET') && ! $request->isMethod('HEAD'))) {
            return $response;
        }

        if ($request->is('admin', 'admin/*')) {
            return $response;
        }

        $target = LegacyRedirect::target($request->path());

        return $target ? redirect($target, 301) : $response;
    }

    /**
     * @return array<string, array{to: string, status: int}>
     */
    private function redirects(): array
    {
        return Cache::remember('site.redirects', 300, function () {
            if (! Schema::hasTable('redirects')) {
                return [];
            }

            $map = [];

            foreach (Redirect::query()->where('is_active', 1)->get(['from_path', 'to_path', 'status_code']) as $redirect) {
                $map[$redirect->from_path] = [
                    'to' => $redirect->to_path,
                    'status' => (int) $redirect->status_code,
                ];
            }

            return $map;
        });
    }
}
