import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from '@inertiajs/react';
import Pagination from "@/Components/Pagination";
import { useState } from 'react';

export default function Index({ auth, item, filters }) {

    const [search, setSearch] = useState(filters.search || "");

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route("item.index"), { search });
    };

    const handleDelete = (id) => {
        if (confirm('Apakah akan menghapus item ini?')) {
            router.delete(route('item.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Item" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">

                        {/* Header */}
                        <div className="flex justify-between items-center mb-4">
                            <h1 className="text-xl font-bold">Daftar Product</h1>

                            <Link
                                href={route('item.create')}
                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                            >
                                Add Item
                            </Link>
                        </div>

                        {/* Search Only */}
                        <form onSubmit={handleSearch} className="mb-5">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="border rounded px-3 py-2 w-1/3"
                            />

                            <button
                                type="submit"
                                className="bg-gray-700 hover:bg-gray-900 text-white px-4 py-2 ml-3 rounded"
                            >
                                Search
                            </button>
                        </form>

                        {/* Table */}
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Nama</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Price</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Category</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Deskripsi</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="bg-white divide-y divide-gray-200">
                                {item.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                                            Tidak ada data.
                                        </td>
                                    </tr>
                                ) : (
                                    item.data.map((row) => (
                                        <tr key={row.id}>
                                            <td className="px-6 py-4">{row.name}</td>
                                            <td className="px-6 py-4">{new Intl.NumberFormat("id-ID").format(row.price)}</td>
                                            <td className="px-6 py-4">{row.category}</td>
                                            <td className="px-6 py-4">{row.describ}</td>

                                            <td className="px-6 py-4 flex space-x-3">
                                                <Link
                                                    href={route('item.edit', row.id)}
                                                    className="text-indigo-600 hover:text-indigo-900"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    onClick={() => handleDelete(row.id)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>

                        <Pagination links={item.links} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
