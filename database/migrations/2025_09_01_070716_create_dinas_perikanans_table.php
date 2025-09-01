<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dinas_perikanans', function (Blueprint $table) {
            $table->id();
            $table->integer('tahun');
            $table->string('bulan');
            $table->json('rows'); // simpan data inputan kategori & jumlah
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dinas_perikanans');
    }
};
