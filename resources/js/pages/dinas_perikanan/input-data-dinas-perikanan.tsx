import AppLayout from '@/layouts/app-layout';
import { inputdataperikanan } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Input Data',
        href: inputdataperikanan().url,
    },
];

const kategori = [
    "Penangkapan Di Laut",
    "Penangkapan di perairan umum",
    "Budidaya laut (rumput laut)",
    "Budidaya Tambak (rumput laut)",
    "Budidaya Tambak (udang)",
    "Budidaya Tambak (ikan lainnya)",
    "Budidaya Kolam",
];

export default function Dashboard() {
    const { data, setData, post, processing, reset } = useForm({
        tahun: 2025,
        bulan: 'Januari',
        rows: kategori.map((k) => ({ nama: k, jumlah: '' })),
    });

    const [message, setMessage] = useState<string | null>(null);

    const updateRow = (index: number, value: string) => {
        const newRows = [...data.rows];
        newRows[index].jumlah = value;
        setData('rows', newRows);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        post(route('dinasperikanan.store'), {
            onSuccess: () => {
                setMessage('✅ Data berhasil disimpan!');
                reset(); // kosongkan form setelah berhasil
            },
            onError: () => {
                setMessage('❌ Gagal menyimpan data, periksa kembali.');
            },
        });
    };

    // Auto hilangkan notifikasi setelah 3 detik
    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => setMessage(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Input Data" />

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Notifikasi */}
                {message && (
                    <div
                        className={`p-3 rounded-lg text-white ${
                            message.startsWith('✅')
                                ? 'bg-green-600'
                                : 'bg-red-600'
                        }`}
                    >
                        {message}
                    </div>
                )}

                {/* Tahun & Bulan */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Tahun</label>
                        <select
                            value={data.tahun}
                            onChange={(e) => setData('tahun', Number(e.target.value))}
                            className="w-full border rounded-lg p-2"
                        >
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
                            value={data.bulan}
                            onChange={(e) => setData('bulan', e.target.value)}
                            className="w-full border rounded-lg p-2"
                        >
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

                {/* Input Data Tabel */}
                <div>
                    <table className="w-full border rounded-lg overflow-hidden">
                        <thead className="bg-slate-800">
                            <tr>
                                <th className="border px-3 py-2 text-white">Indikator</th>
                                <th className="border px-3 py-2 text-white">Jumlah (Ton)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.rows.map((row, i) => (
                                <tr key={i}>
                                    <td className="border px-3 py-2 bg-gray-50">
                                        {row.nama}
                                    </td>
                                    <td className="border px-3 py-2">
                                        <input
                                            type="number"
                                            value={row.jumlah}
                                            onChange={(e) => updateRow(i, e.target.value)}
                                            className="w-full border rounded p-1"
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-slate-800 text-white px-4 py-2 rounded-lg shadow hover:bg-slate-700"
                    >
                        {processing ? 'Menyimpan...' : 'Simpan Data'}
                    </button>
                </div>
            </form>
        </AppLayout>
    );
}
