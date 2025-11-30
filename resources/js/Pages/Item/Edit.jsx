import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Edit({ auth, item }) {
    const { data, setData, put, processing, errors } = useForm({
        name: item.name || "",
        price: item.price || "",
        category: item.category || "",
        describ: item.describ || "",
    });

    const handleUpdate = (e) => {
        e.preventDefault();
        put(route("item.update", item.id));
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Edit Item" />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white shadow-sm sm:rounded-lg p-6">
                        <h1 className="text-2xl font-bold mb-6">Perbarui Item</h1>

                        <form onSubmit={handleUpdate}>
                            {/* Nama */}
                            <div className="mb-4">
                                <InputLabel htmlFor="name" value="Nama" />
                                <TextInput
                                    id="name"
                                    type="text"
                                    className="mt-1 block w-full"
                                    value={data.name}
                                    onChange={(e) => setData("name", e.target.value)}
                                    placeholder="Masukkan nama"
                                    autoFocus
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            {/* Deskripsi */}
                            <div className="mb-4">
                                <InputLabel htmlFor="describ" value="Deskripsi" />
                                <textarea
                                    id="describ"
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    rows="4"
                                    value={data.describ}
                                    onChange={(e) => setData("describ", e.target.value)}
                                    placeholder="Masukkan deskripsi item"
                                ></textarea>
                                <InputError message={errors.describ} className="mt-2" />
                            </div>

                            {/* Harga */}
                            <div className="mb-4">
                                <InputLabel htmlFor="price" value="Harga" />
                                <TextInput
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    className="mt-1 block w-full"
                                    value={data.price}
                                    onChange={(e) => setData("price", e.target.value)}
                                    placeholder="0"
                                />
                                <InputError message={errors.price} className="mt-2" />
                            </div>

                            {/* Kategori */}
                            <div className="mb-4">
                                <InputLabel htmlFor="category" value="Kategori" />
                                <select
                                    id="category"
                                    className="mt-1 block w-full border-gray-300 rounded-md"
                                    value={data.category}
                                    onChange={(e) => setData("category", e.target.value)}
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
                                <InputError message={errors.category} className="mt-2" />
                            </div>

                            {/* Tombol Aksi */}
                            <div className="flex items-center gap-4 mt-6">
                                <PrimaryButton disabled={processing}>
                                    {processing ? "Menyimpan..." : "Perbarui Item"}
                                </PrimaryButton>

                                <Link
                                    href={route("item.index")}
                                    className="text-gray-600 hover:text-gray-900 underline"
                                >
                                    Kembali
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
