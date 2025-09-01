<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DinasPerikanan extends Model
{
    protected $fillable = ['tahun', 'bulan', 'rows'];

    protected $casts = [
        'rows' => 'array', // otomatis decode json jadi array
    ];
}
