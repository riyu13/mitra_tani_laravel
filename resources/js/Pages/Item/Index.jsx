import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, item }){
    const [search, SetSearch] = useState('');

    const handleDelete = (id) => {
        if (confirm('Apakah akan menghapus item ini')){
            router.delete(route('item.destroy', id));
        }
    };

    return(
        <AuthenticatedLayout user={auth.user}>
            <Head title="Item"/>

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">

                        {/* Header */}
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-xl font-bold">Daftar Pupuk</h1>

                        <Link href={route('item.create')}
                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                        >
                            Add Item
                        </Link>
                    </div>
                    <table className="min-w-full divide-y deivide-gray-200">
                        <thead>
                            <tr>
                                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Nama</th>
                                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Descripsi</th>
                                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {item.data.map((item) =>(
                            <tr>
                                <td className="px-6 py whitespace-nowrap">{item.name}</td>
                                <td className="px-6 py whitespace-nowrap">{item.price}</td>
                                <td className="px-6 py whitespace-nowrap">{item.category}</td>
                                <td className="px-6 py whitespace-nowrap">{item.describ}</td>
                                <td className="px-6 py whitespace-nowrap flex">
                                    <Link href={route('item.edit', item.id)} className="itext-indigo-600 hover:text-indigo-900 mr-3">
                                    Edit
                                    </Link>
                                    <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                                ))}
                        </tbody>
                    </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    )
}