<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = config('admin.email');
        $password = config('admin.password');

        if (! is_string($email) || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
            throw new RuntimeException('Set a valid ADMIN_EMAIL before seeding the administrator.');
        }

        if (! is_string($password) || $password === '') {
            throw new RuntimeException('Set ADMIN_PASSWORD before seeding the administrator.');
        }

        if (app()->isProduction() && $password === 'admin123') {
            throw new RuntimeException('ADMIN_PASSWORD must not use the development password in production.');
        }

        $admin = User::firstOrNew(['email' => $email]);
        $attributes = [
            'name' => 'Admin',
            'role' => 'admin',
        ];

        if (! $admin->exists) {
            $attributes['password'] = $password;
            $attributes['email_verified_at'] = now();
        }

        $admin->forceFill($attributes)->save();
    }
}
