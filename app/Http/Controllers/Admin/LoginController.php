<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\Seo;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('admin/Login', [
            'seo' => Seo::make(
                title: 'Prijava u administraciju',
                description: 'Prijava za postavke analitike i Search Console.',
                path: '/admin/login',
                robots: 'noindex, nofollow',
            ),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ], [
            'email.required' => 'Unesite e-mail.',
            'email.email' => 'Unesite ispravnu e-mail adresu.',
            'password.required' => 'Unesite lozinku.',
        ]);

        if (! Auth::attempt($credentials, $request->boolean('remember'))) {
            throw ValidationException::withMessages([
                'email' => 'E-mail ili lozinka nisu ispravni.',
            ]);
        }

        $request->session()->regenerate();

        return redirect()->intended(route('admin.seo'));
    }

    public function destroy(Request $request): RedirectResponse
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('admin.login');
    }
}
