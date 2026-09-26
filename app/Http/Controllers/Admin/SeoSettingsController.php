<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateSeoSettingsRequest;
use App\Models\SiteSetting;
use App\Support\Seo;
use App\Support\Tracking;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SeoSettingsController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('admin/SeoSettings', [
            'channels' => [
                'ga4' => Tracking::describe('ga4'),
                'gtm' => Tracking::describe('gtm'),
                'gsc' => Tracking::describe('gsc'),
            ],
            'links' => [
                'sitemap' => Seo::absolute('/sitemap.xml'),
                'robots' => Seo::absolute('/robots.txt'),
                'llms' => Seo::absolute('/llms.txt'),
                'llmsFull' => Seo::absolute('/llms-full.txt'),
            ],
            'seo' => Seo::make(
                title: 'Analitika i SEO',
                description: 'Google Analytics, Search Console i mapa sajta.',
                path: '/admin',
                robots: 'noindex, nofollow',
            ),
        ]);
    }

    public function update(UpdateSeoSettingsRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if (! Tracking::locked('ga4')) {
            $this->save('ga4_id', $data['ga4_id'] ?? null);
        }

        if (! Tracking::locked('gtm')) {
            $this->save('gtm_id', $data['gtm_id'] ?? null);
        }

        if (! Tracking::locked('gsc')) {
            $this->save('gsc_verification', $data['gsc_verification'] ?? null);
        }

        return redirect()->route('admin.seo')->with('success', 'Postavke su sačuvane.');
    }

    private function save(string $key, ?string $value): void
    {
        SiteSetting::updateOrCreate(['key' => $key], ['value' => $value ?? '']);
    }
}
