import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { route } from 'ziggy-js';

export default function Index({ posts }: { posts: any[] }) {
    const { data, setData, post, processing, reset } = useForm({
        title: '',
        content: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('posts.store'), {
            onSuccess: () => reset(),
        });
    };

    return (
        <AppLayout>
            <Head title="Posts" />

            <div className="p-6 space-y-6">
                <h1 className="text-xl font-bold">Tambah Post</h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block mb-1">Judul</label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full border rounded p-2"
                        />
                    </div>
                    <div>
                        <label className="block mb-1">Konten</label>
                        <textarea
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            className="w-full border rounded p-2"
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                        {processing ? 'Menyimpan...' : 'Simpan'}
                    </button>
                </form>

                <h2 className="text-lg font-semibold mt-8">Daftar Post</h2>
                <ul className="list-disc pl-5">
                    {posts.map((post) => (
                        <li key={post.id}>
                            <strong>{post.title}</strong> - {post.content}
                        </li>
                    ))}
                </ul>
            </div>
        </AppLayout>
    );
}
