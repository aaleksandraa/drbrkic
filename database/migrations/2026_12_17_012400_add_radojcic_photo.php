<?php

use App\Models\Doctor;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        Doctor::query()->where('slug', 'nebojsa-radojcic')->update([
            'photo_path' => '/images/tim/dr-nebojsa-radojcic.jpg',
        ]);
    }

    public function down(): void
    {
        Doctor::query()->where('slug', 'nebojsa-radojcic')->update([
            'photo_path' => null,
        ]);
    }
};
