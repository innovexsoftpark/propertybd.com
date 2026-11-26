<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_person_can_register_and_gets_a_token(): void
    {
        $res = $this->postJson('/api/v1/auth/register', [
            'name' => 'Rahim Uddin', 'email' => 'rahim@example.com', 'phone' => '01712345678',
            'password' => 'secret-pass', 'password_confirmation' => 'secret-pass', 'role' => 'seller',
        ]);

        $res->assertCreated()->assertJsonPath('user.role', 'seller')->assertJsonStructure(['token']);
    }

    public function test_nobody_can_register_as_admin(): void
    {
        $this->postJson('/api/v1/auth/register', [
            'name' => 'Mallory', 'email' => 'm@example.com',
            'password' => 'secret-pass', 'password_confirmation' => 'secret-pass', 'role' => 'admin',
        ])->assertUnprocessable()->assertJsonValidationErrors('role');
    }

    public function test_phone_must_be_a_bangladeshi_mobile_number(): void
    {
        $this->postJson('/api/v1/auth/register', [
            'name' => 'Karim', 'email' => 'k@example.com', 'phone' => '12345',
            'password' => 'secret-pass', 'password_confirmation' => 'secret-pass',
        ])->assertJsonValidationErrors('phone');
    }

    public function test_login_me_and_logout(): void
    {
        User::factory()->create(['email' => 'nadia@example.com', 'password' => 'secret-pass']);

        $token = $this->postJson('/api/v1/auth/login', ['email' => 'nadia@example.com', 'password' => 'secret-pass'])
            ->assertOk()->json('token');

        $this->withToken($token)->getJson('/api/v1/auth/me')->assertOk()->assertJsonPath('data.email', 'nadia@example.com');
        $this->withToken($token)->postJson('/api/v1/auth/logout')->assertOk();

        $this->app['auth']->forgetGuards();
        $this->withToken($token)->getJson('/api/v1/auth/me')->assertUnauthorized();
    }

    public function test_wrong_password_is_rejected(): void
    {
        User::factory()->create(['email' => 'nadia@example.com', 'password' => 'secret-pass']);

        $this->postJson('/api/v1/auth/login', ['email' => 'nadia@example.com', 'password' => 'nope'])
            ->assertJsonValidationErrors('email');
    }
}
