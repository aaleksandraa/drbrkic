<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LegacyRedirectTest extends TestCase
{
    use RefreshDatabase;

    public function test_old_gallery_and_department_urls_land_on_the_matching_page(): void
    {
        $this->get('/medicenter_gallery_category/kardiologija')
            ->assertRedirect('/odjeljenja/specijalisticki-pregledi');

        $this->get('/medicenter_gallery_category/kardiologija/')
            ->assertRedirect('/odjeljenja/specijalisticki-pregledi');

        $this->get('/odjeljenje/radiologija')
            ->assertRedirect('/odjeljenja/radiologija');

        $this->get('/nasi-doktori')
            ->assertRedirect('/doktori');

        $this->get('/ct-aparat-u-bih-canon-aquilion-lightning-160-slojeva')
            ->assertRedirect('/novosti/ct-aparat-u-bih-canon-aquilion-lightning-160-slojeva');

        $this->get('/category/news')
            ->assertRedirect('/novosti');
    }

    public function test_other_old_pages_go_home_and_probes_stay_missing(): void
    {
        $this->get('/posjeta-djecijeg-kardiologa-10')->assertRedirect('/');
        $this->get('/stari-link-koji-vise-ne-postoji')->assertRedirect('/');
        $this->get('/wp-json/wp/v2/users')->assertNotFound();
        $this->get('/wp-content/themes/medicenter/js/main.js')->assertNotFound();
    }
}
