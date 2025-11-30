import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function AdminLayout({ user, children }) {
    return (
        <AuthenticatedLayout user={user}>
            <div className="min-h-screen bg-gray-100">
                <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                    {children}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
