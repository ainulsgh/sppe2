<?php

namespace App\Http\Controllers;

use App\Models\DinasPerikanan;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DinasPerikananController extends Controller
{
    public function index()
    {
        $data = DinasPerikanan::latest()->get();
        return Inertia::render('dinas_perikanan/data-dinas-perikanan', [
            'items' => $data,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'tahun' => 'required|integer',
            'bulan' => 'required|string',
            'rows'  => 'required|array',
        ]);

        DinasPerikanan::create($validated);

        return back()->with('success', 'Data berhasil disimpan!');
    }

    public function destroy(DinasPerikanan $dinasPerikanan)
    {
        $dinasPerikanan->delete();
        return back()->with('success', 'Data berhasil dihapus!');
    }
}
