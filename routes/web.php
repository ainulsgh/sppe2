<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\DinasPerikananController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // input form
    Route::get('input-data-dinas-perikanan', function () {
        return Inertia::render('dinas_perikanan/input-data-dinas-perikanan');
    })->name('inputdataperikanan');

    // tampil data
    Route::get('data-dinas-perikanan', [DinasPerikananController::class, 'index'])->name('dataperikanan');

    // simpan data
    Route::post('data-dinas-perikanan', [DinasPerikananController::class, 'store'])->name('dinasperikanan.store');

    // hapus data
    Route::delete('data-dinas-perikanan/{dinasPerikanan}', [DinasPerikananController::class, 'destroy'])->name('dinasperikanan.destroy');
});

use App\Http\Controllers\PostController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/posts', [PostController::class, 'index'])->name('posts.index');
    Route::post('/posts', [PostController::class, 'store'])->name('posts.store');
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';

// use Illuminate\Support\Facades\Route;
// use Inertia\Inertia;
// use App\Http\Controllers\DinasPerikananController;

// Route::get('/', function () {
//     return Inertia::render('auth/login');
// })->name('home');

// Route::middleware(['auth', 'verified'])->group(function () {
//     Route::get('dashboard', function () {
//         return Inertia::render('dashboard');
//     })->name('dashboard');

//     //route baru untuk input data
//     Route::get('input-data-dinas-perikanan', function () {
//         return Inertia::render('input-data-dinas-perikanan');
//     })->name('inputdataperikanan');

//     Route::post('/dinas-perikanan/store', [DinasPerikananController::class, 'store'])
//         ->name('dinasperikanan.store');
// });
