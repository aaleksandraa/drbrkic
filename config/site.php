<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Coming soon (20 godina animacija)
    |--------------------------------------------------------------------------
    |
    | Kada je uključeno, javni GET zahtjevi vraćaju HTML animaciju iz
    | public/coming-soon (videobrkic). Admin (/admin/*) i health (/up) rade
    | normalno. Za pregled punog sajta: ?preview=TAJNI_KLJUČ (sessija).
    |
    */

    'coming_soon' => (bool) env('SITE_COMING_SOON', false),

    'coming_soon_preview_key' => env('SITE_COMING_SOON_PREVIEW_KEY'),

    'coming_soon_password' => env('SITE_COMING_SOON_PASSWORD'),

];