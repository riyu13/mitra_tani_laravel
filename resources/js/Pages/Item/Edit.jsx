import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, userForm } from "@inertiajs/react"

export default function Edit({ auth, item}) {
    const { data, setData, put, processing, errors } = useForm({
        name: item.name || '',
        price: item.price ||'',
        category: item.category||'',
        describ: item.describ||'',
    });

    const handleUpdate = (e) => {
        e.preventDefault();
        put(route('item.update', item.id));
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Tambah Item"/>
            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white shadow-sm sm:rounded-lg p-6">
                     <h1 className="text-2xl font-bold mb-6">Perbarui Item Baru</h1>
                        <form onSubmit={handleUpdate}>
                            <div className="mb-4">
                                <label htmlFor="name" className="block font-medium text-sm text-gray-700">Nama</label>
                                <TextInput
                                    id="name"
                                    type="text"
                                    className="mt-1 block w-full"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Masukkan name"
                                    autoFocus
                                />
                                {errors.name && <div className="text-red-600 text-sm mt-1">{errors.name}</div> }
                                </div>
                            <div className="mb-4">
                                <label htmlFor="describ" className="blocl font-mdoium text-sm text-gray-700">Deskripsi</label>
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
                                </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    )
}
