<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = ['title', 'description', 'stack', 'link', 'order'];

    protected $casts = [
        'stack' => 'array',
    ];
}
