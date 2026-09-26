<?php

namespace App\Http\Requests\Admin;

use App\Support\Tracking;
use Illuminate\Foundation\Http\FormRequest;

class UpdateSeoSettingsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'ga4_id' => Tracking::locked('ga4') ? null : Tracking::normalizeId($this->input('ga4_id')),
            'gtm_id' => Tracking::locked('gtm') ? null : Tracking::normalizeId($this->input('gtm_id')),
            'gsc_verification' => Tracking::locked('gsc') ? null : Tracking::normalizeVerification($this->input('gsc_verification')),
        ]);
    }

    /**
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return [
            'ga4_id' => ['nullable', 'regex:/^G-[A-Z0-9]{4,32}$/'],
            'gtm_id' => ['nullable', 'regex:/^GTM-[A-Z0-9]{4,32}$/'],
            'gsc_verification' => ['nullable', 'regex:/^[A-Za-z0-9_+\/=-]{8,200}$/'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'ga4_id.regex' => 'GA4 measurement ID izgleda kao G-XXXXXXXX.',
            'gtm_id.regex' => 'GTM container ID izgleda kao GTM-XXXXXXX.',
            'gsc_verification.regex' => 'Zalijepite verifikacioni kod ili cijeli HTML meta tag iz Search Console.',
        ];
    }
}
