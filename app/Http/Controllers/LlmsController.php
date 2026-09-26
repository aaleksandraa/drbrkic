<?php

namespace App\Http\Controllers;

use App\Support\LlmsTxt;
use Illuminate\Http\Response;

class LlmsController extends Controller
{
    public function __invoke(): Response
    {
        return $this->respond(false);
    }

    public function full(): Response
    {
        return $this->respond(true);
    }

    private function respond(bool $full): Response
    {
        return response(LlmsTxt::render($full), 200, [
            'Content-Type' => 'text/plain; charset=UTF-8',
            'X-Robots-Tag' => 'index, follow',
            'Cache-Control' => 'public, max-age=300',
        ]);
    }
}
