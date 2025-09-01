import AppLayout from '@/layouts/app-layout';
import { dataperikanan } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { Eye, Trash2 } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Data',
        href: dataperikanan().url,
    },
];

export default function DataPerikanan() {
    const [tahunFilter, setTahunFilter] = useState<number | 'all'>('all');
    const [bulanFilter, setBulanFilter] = useState<string | 'all'>('all');

    const dataDummy = [
        { id: 1, tahun: 2025, bulan: 'Januari' },
        { id: 2, tahun: 2025, bulan: 'Februari' },
        { id: 3, tahun: 2024, bulan: 'Desember' },
    ];

    const filteredData = dataDummy.filter((d) => {
        const byTahun = tahunFilter === 'all' || d.tahun === tahunFilter;
        const byBulan = bulanFilter === 'all' || d.bulan === bulanFilter;
        return byTahun && byBulan;
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Data Perikanan" />

            <div className="p-6 space-y-6">
                {/* Filter */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Tahun</label>
                        <select
                            value={tahunFilter}
                            onChange={(e) =>
                                setTahunFilter(
                                    e.target.value === 'all'
                                        ? 'all'
                                        : Number(e.target.value)
                                )
                            }
                            className="w-full border rounded-lg p-2"
                        >
                            <option value="all">Semua</option>
                            {[2023, 2024, 2025, 2026, 2027].map((t) => (
                                <option key={t} value={t}>
                                    {t}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Bulan</label>
                        <select
                            value={bulanFilter}
                            onChange={(e) => setBulanFilter(e.target.value)}
                            className="w-full border rounded-lg p-2"
                        >
                            <option value="all">Semua</option>
                            {[
                                'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
                                'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
                            ].map((b) => (
                                <option key={b} value={b}>
                                    {b}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Tabel Data */}
                <div>
                    <table className="w-full border rounded-lg overflow-hidden">
                        <thead className="bg-slate-800">
                            <tr>
                                <th className="border px-3 py-2 text-white">Tahun</th>
                                <th className="border px-3 py-2 text-white">Bulan</th>
                                <th className="border px-3 py-2 text-white">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((row) => (
                                <tr key={row.id}>
                                    <td className="border px-3 py-2">{row.tahun}</td>
                                    <td className="border px-3 py-2">{row.bulan}</td>
                                    <td className="border px-3 py-2 flex gap-2">
                                        <button className="flex items-center gap-1 text-blue-600 hover:underline">
                                            <Eye size={16} /> Lihat
                                        </button>
                                        <button className="flex items-center gap-1 text-red-600 hover:underline">
                                            <Trash2 size={16} /> Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredData.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={3}
                                        className="text-center py-4 text-gray-500"
                                    >
                                        Tidak ada data
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
