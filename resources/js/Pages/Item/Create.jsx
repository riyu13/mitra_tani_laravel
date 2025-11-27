import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        price: '',
        category: '',
        describ: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('item.store'));
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Tambah Item" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white shadow-sm sm:rounded-lg p-6">

                        <h1 className="text-2xl font-bold mb-6">Tambah Item Baru</h1>

                        {/* Form */}
                        <form onSubmit={handleSubmit}>

                            {/* Nama Produk */}
                            <div className="mb-4">
                                <label htmlFor="name" className="block font-medium text-sm text-gray-700">
                                    Nama
                                </label>
                                <TextInput
                                    id="name"
                                    type="text"
                                    className="mt-1 block w-full"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Masukkan nama produk"
                                    autoFocus
                                />
                                {errors.name && <div className="text-red-600 text-sm mt-1">{errors.name}</div>}
                            </div>

                            {/* Deskripsi Produk */}
                            <div className="mb-4">
                                <label htmlFor="describ" className="block font-medium text-sm text-gray-700">
                                    Deskripsi (Opsional)
                                </label>
                                <textarea
                                    id="describ"
                                    rows="4"
                                    className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm"
                                    value={data.describ}
                                    onChange={(e) => setData('describ', e.target.value)}
                                    placeholder="Masukkan deskripsi produk"
                                />
                                {errors.describ && (
                                    <div className="text-red-600 text-sm mt-1">{errors.describ}</div>
                                )}
                            </div>

                            {/* Harga & Stok */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">

                                {/* Harga */}
                                <div>
                                    <label htmlFor="price" className="block font-medium text-sm text-gray-700">
                                        Harga
                                    </label>
                                    <TextInput
                                        id="price"
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        className="mt-1 block w-full"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        placeholder="0"
                                    />
                                    {errors.price && <div className="text-red-600 text-sm mt-1">{errors.price}</div>}
                                </div>

                                {/* kategori */}
                                <div>
                                    <label htmlFor="category" className="block font-medium text-sm text-gray-700">
                                        Kategori
                                    </label>
                                    <select
                                        id="category"
                                        className="mt-1 block w-full border-gray-300 rounded-md"
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                    >
                                        <option value="">Pilih Kategori</option>
                                        <option value="A">Alat</option>
                                        <option value="P">Pupuk</option>
                                        <option value="H">Herbisida</option>
                                        <option value="OJ">Obat Jamur</option>
                                        <option value="PD">Pupuk Daun</option>
                                        <option value="Padi">Padi</option>
                                        <option value="AB">Aplikasi Benih</option>
                                        <option value="I">Insektisida</option>
                                        <option value="OC">Obat Cabuk</option>
                                        <option value="OT">Obat Tikus</option>
                                        <option value="OLB">Obat Lalat Buah</option>
                                        <option value="O">Other</option>
                                        <option value="T">Tali</option>
                                    </select>
                                    {errors.category && <div className="text-red-600 text-sm mt-1">{errors.category}</div>}
                                </div>

                            </div>

                            {/* Tombol Aksi */}
                            <div className="flex justify-end gap-3">
                                <Link
                                    href={route('item.index')}
                                    className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-6 rounded transition duration-150"
                                >
                                    Batal
                                </Link>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded transition duration-150"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Produk'}
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
