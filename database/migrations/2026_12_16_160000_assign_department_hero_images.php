<?php

use App\Models\Department;
use App\Models\Service;
use App\Support\DepartmentHero;
use App\Support\ServiceHero;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        foreach (Department::query()->get(['id', 'slug']) as $department) {
            Department::whereKey($department->id)->update([
                'image_path' => DepartmentHero::cardPath($department->slug),
            ]);
        }

        $customServiceHeroSlugs = ['limfna-drenaza', 'hidzama-cupping-terapija', 'shockwave-terapija'];

        Service::query()
            ->with('department:id,slug')
            ->each(function (Service $service) use ($customServiceHeroSlugs) {
                if (in_array($service->slug, $customServiceHeroSlugs, true) && ServiceHero::forSlug($service->slug)) {
                    return;
                }

                $service->update([
                    'image_path' => DepartmentHero::cardPath($service->department?->slug),
                ]);
            });
    }

    public function down(): void
    {
        // Vraća na stare crop oznake iz seedera; pokrenite db:seed ako treba puni reset.
    }
};