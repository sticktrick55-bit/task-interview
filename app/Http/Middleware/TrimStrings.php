<?php

namespace App\Http\Middleware;

use Illuminate\Http\Middleware\ValidatePostSize;

class TrimStrings extends \Illuminate\Foundation\Http\Middleware\TrimStrings
{
    protected $except = [
        'password',
        'password_confirmation',
    ];
}
