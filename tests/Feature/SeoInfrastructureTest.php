<?php

namespace Tests\Feature;

use App\Models\Department;
use App\Models\Doctor;
use App\Models\NewsArticle;
use App\Models\Service;
use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SeoInfrastructureTest extends TestCase
{
    use RefreshDatabase;

    public function test_sitemap_lists_public_urls_and_skips_hidden_ones(): void
    {
        Department::create([
            'name' => 'Radiologija',
            'slug' => 'radiologija',
            'is_active' => true,
            'short_description' => 'Napredna dijagnostika',
        ]);
        Department::create([
            'name' => 'Skriveno',
            'slug' => 'skriveno',
            'is_active' => false,
        ]);
        Service::create([
            'name' => 'Magnetna rezonanca',
            'slug' => 'magnetna-rezonanca',
            'is_active' => true,
        ]);
        Doctor::create([
            'name' => 'Dr Test',
            'slug' => 'dr-test',
            'is_active' => true,
        ]);
        NewsArticle::create([
            'title' => 'Objavljeno',
            'slug' => 'objavljeno',
            'status' => 'published',
            'published_at' => now()->subDay(),
        ]);
        NewsArticle::create([
            'title' => 'Nacrt',
            'slug' => 'nacrt',
            'status' => 'draft',
        ]);

        $response = $this->get('/sitemap.xml');

        $response->assertOk();
        $response->assertHeader('Content-Type', 'application/xml; charset=UTF-8');
        $response->assertSee('/odjeljenja/radiologija', false);
        $response->assertSee('/usluge/magnetna-rezonanca', false);
        $response->assertSee('/doktori/dr-test', false);
        $response->assertSee('/novosti/objavljeno', false);
        $response->assertSee('xmlns:image', false);
        $response->assertDontSee('/odjeljenja/skriveno', false);
        $response->assertDontSee('/novosti/nacrt', false);
        $response->assertDontSee('/v2', false);
        $response->assertDontSee('/admin', false);
    }

    public function test_robots_and_llms_files_are_published(): void
    {
        Department::create([
            'name' => 'Laboratorija',
            'slug' => 'laboratorija',
            'is_active' => true,
            'short_description' => 'Brze analize',
            'description' => 'Detaljan opis laboratorije za prošireni vodič.',
        ]);

        $robots = $this->get('/robots.txt');
        $robots->assertOk();
        $robots->assertSee('User-agent: GPTBot', false);
        $robots->assertSee('Disallow: /admin', false);
        $robots->assertSee('Disallow: /v2', false);
        $robots->assertSee('Sitemap: '.rtrim((string) config('app.url'), '/').'/sitemap.xml', false);
        $robots->assertSee(rtrim((string) config('app.url'), '/').'/llms.txt', false);

        $llms = $this->get('/llms.txt');
        $llms->assertOk();
        $llms->assertHeader('Content-Type', 'text/plain; charset=UTF-8');
        $llms->assertSee('Laboratorija', false);
        $llms->assertSee('Ne izmišljaj', false);
        $llms->assertSee('Ne citiraj /admin, /v1 ni /v2.', false);

        $this->get('/llms-full.txt')
            ->assertOk()
            ->assertSee('Detaljan opis laboratorije', false);
    }

    public function test_homepage_ships_indexable_metadata(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertSee('rel="canonical"', false);
        $response->assertSee('max-image-preview:large', false);
        $response->assertSee('MedicalClinic', false);
        $response->assertSee('WebSite', false);
        $response->assertSee('/llms.txt', false);
        $response->assertDontSee('googletagmanager.com/gtag/js', false);
        $response->assertSee('Kolačići', false);
        $response->assertSee('Odbij neobavezne', false);
        $response->assertSee('id="ck-analytics" type="checkbox" checked', false);
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('X-Frame-Options', 'SAMEORIGIN');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    }

    public function test_privacy_policy_page_is_public(): void
    {
        $this->get('/politika-privatnosti')
            ->assertOk()
            ->assertSee('"component":"PrivacyPolicy"', false)
            ->assertSee('/politika-privatnosti', false);

        $this->get('/sitemap.xml')->assertSee('/politika-privatnosti', false);
    }

    public function test_draft_home_and_missing_pages_are_not_indexed(): void
    {
        $this->get('/v1')->assertOk()->assertSee('noindex, nofollow', false);
        $this->get('/v2')->assertOk()->assertSee('noindex, nofollow', false);
        $this->get('/v3')->assertRedirect('/');
        $this->get('/nema-ove-stranice')->assertRedirect('/');
        $this->get('/nema-ove-stranice.jpg')->assertNotFound()->assertSee('noindex, nofollow', false);
    }

    public function test_analytics_and_search_console_can_be_saved_in_admin(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->put('/admin', [
            'ga4_id' => 'g-abc12345',
            'gtm_id' => '',
            'gsc_verification' => '<meta name="google-site-verification" content="verifyToken1" />',
        ])->assertRedirect('/admin');

        $this->assertSame('G-ABC12345', SiteSetting::where('key', 'ga4_id')->value('value'));

        $home = $this->get('/');
        $home->assertSee('https://www.googletagmanager.com/gtag/js?id=G-ABC12345', false);
        $home->assertSee('analytics_storage', false);
        $home->assertSee('content="verifyToken1"', false);
        $home->assertSee('name="google-site-verification"', false);
    }

    public function test_tag_manager_replaces_a_direct_ga4_tag(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->put('/admin', [
            'ga4_id' => 'G-ABC12345',
            'gtm_id' => 'gtm-abcd12',
            'gsc_verification' => '',
        ])->assertRedirect();

        $home = $this->get('/');
        $home->assertSee('gtm.js?id=', false);
        $home->assertSee('GTM-ABCD12', false);
        $home->assertDontSee('gtag/js?id=G-ABC12345', false);
    }

    public function test_environment_values_override_and_lock_the_panel(): void
    {
        config([
            'seo.ga4_measurement_id' => 'G-ENV12345',
            'seo.google_site_verification' => '',
        ]);

        SiteSetting::create(['key' => 'ga4_id', 'value' => 'G-DB123456']);
        $user = User::factory()->create();

        $this->actingAs($user)->put('/admin', [
            'ga4_id' => 'G-HACK1234',
            'gtm_id' => '',
            'gsc_verification' => 'panelToken',
        ])->assertRedirect();

        $this->assertSame('G-DB123456', SiteSetting::where('key', 'ga4_id')->value('value'));
        $this->assertSame('panelToken', SiteSetting::where('key', 'gsc_verification')->value('value'));

        $home = $this->get('/');
        $home->assertSee('G-ENV12345', false);
        $home->assertDontSee('G-DB123456', false);
        $home->assertDontSee('G-HACK1234', false);
        $home->assertSee('panelToken', false);

        $this->actingAs($user)->get('/admin')
            ->assertOk()
            ->assertSee('G-ENV12345', false)
            ->assertSee('"locked":true', false);
    }

    public function test_invalid_measurement_id_is_rejected(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)->from('/admin')->put('/admin', [
            'ga4_id' => 'UA-123456',
            'gtm_id' => '',
            'gsc_verification' => '',
        ])->assertRedirect('/admin')->assertSessionHasErrors('ga4_id');
    }

    public function test_admin_requires_login_and_is_not_indexed(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->get('/admin/login')->assertOk()->assertHeader('X-Robots-Tag', 'noindex, nofollow');

        $user = User::factory()->create();

        $this->post('/admin/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ])->assertSessionHasErrors('email');

        $this->post('/admin/login', [
            'email' => $user->email,
            'password' => 'password',
        ])->assertRedirect('/admin');

        $this->actingAs($user)->get('/admin/login')->assertRedirect('/admin');
    }
}
