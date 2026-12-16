<?php

use App\Http\Controllers\Admin\LoginController;
use App\Http\Controllers\Admin\SeoSettingsController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\LlmsController;
use App\Http\Controllers\NewsController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\RobotsController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\SitemapController;
use App\Http\Middleware\NoIndex;
use App\Support\Seo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::view('/uskoro', 'coming-soon')->name('coming-soon.preview');

Route::post('/pristup', function (Request $request) {
    $expected = (string) config('site.coming_soon_password');
    $given = (string) $request->input('password', '');

    if ($expected !== '' && hash_equals($expected, $given)) {
        $request->session()->put('site_preview_bypass', true);

        return redirect('/');
    }

    return redirect()->back()->with('coming_soon_error', 'Pogrešna lozinka.');
})->middleware('throttle:12,1')->name('coming-soon.unlock');

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/v1', [HomeController::class, 'v1'])->name('home.v1');
Route::get('/v2', [HomeController::class, 'v2'])->name('home.v2');
Route::permanentRedirect('/v3', '/');
Route::get('/o-nama', [PageController::class, 'about'])->name('about');
Route::get('/politika-privatnosti', [PageController::class, 'privacyPolicy'])->name('privacy-policy');
Route::get('/cjenovnik', [PageController::class, 'priceList'])->name('price-list');

Route::get('/kontakt', [ContactController::class, 'show'])->name('contact');
Route::post('/kontakt', [ContactController::class, 'store'])
    ->middleware('throttle:contact')
    ->name('contact.store');

Route::get('/doktori', [DoctorController::class, 'index'])->name('doctors.index');
Route::get('/doktori/{slug}', [DoctorController::class, 'show'])->name('doctors.show');

Route::get('/odjeljenja/{slug}', [DepartmentController::class, 'show'])->name('departments.show');
Route::get('/usluge/{slug}', [ServiceController::class, 'show'])->name('services.show');

Route::get('/novosti', [NewsController::class, 'index'])->name('news.index');
Route::get('/novosti/{slug}', [NewsController::class, 'show'])->name('news.show');

Route::get('/sitemap.xml', SitemapController::class)->name('sitemap');
Route::get('/robots.txt', RobotsController::class)->name('robots');
Route::get('/llms.txt', LlmsController::class)->name('llms');
Route::get('/llms-full.txt', [LlmsController::class, 'full'])->name('llms.full');

Route::middleware(NoIndex::class)->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('/admin/login', [LoginController::class, 'create'])->name('admin.login');
        Route::post('/admin/login', [LoginController::class, 'store'])
            ->middleware('throttle:8,1')
            ->name('admin.login.store');
    });

    Route::middleware('auth')->group(function () {
        Route::get('/admin', [SeoSettingsController::class, 'edit'])->name('admin.seo');
        Route::put('/admin', [SeoSettingsController::class, 'update'])->name('admin.seo.update');
        Route::post('/admin/logout', [LoginController::class, 'destroy'])->name('admin.logout');
    });
});

Route::fallback(fn () => Inertia::render('NotFound', [
    'seo' => Seo::make(
        title: 'Stranica nije pronađena',
        description: 'Tražena stranica ne postoji.',
        path: '/404',
        robots: 'noindex, nofollow',
    ),
])->toResponse(request())->setStatusCode(404));
