import AdminLayout from "@/Layouts/AdminLayout";
import { Head } from "@inertiajs/react";

export default function Dashboard({ totalItems }) {
    console.log("Total:", totalItems);
    return (
        <AdminLayout>
            <Head title="Dashboard" />

            <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

                <div className="bg-white shadow p-6 rounded-lg border">
                    <h2 className="font-semibold text-xl">Total Product</h2>
                    <p className="text-4xl font-bold mt-2">{totalItems}</p>
                </div>

            </div>
        </AdminLayout>
    );
}
