"use client";

import { useAuthStore } from "@/store";

export default function DashboardSuperAdminPage() {
    const { user } = useAuthStore();

    if (user?.role !== "SUPER_ADMIN") {
        return (
            <p className="text-gray-500">
                You do not have access to this page.
            </p>
        );
    }

    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold">Super Admin Dashboard</h1>
            <p className="text-gray-600">
                System-wide controls will appear here.
            </p>
        </div>
    );
}
