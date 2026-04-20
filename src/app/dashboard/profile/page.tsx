"use client";

import { ProfileCard } from "@/components/profile/ProfileCard";
import { useUserProfile } from "@/hooks/useUser";
import { useAuthStore } from "@/store";

export default function DashboardProfilePage() {
    const { user } = useAuthStore();
    const { data: profile } = useUserProfile(user?.id || "");

    if (!user) {
        return <p className="text-gray-500">Please sign in.</p>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Profile</h1>
            {profile ? (
                <ProfileCard profile={profile} />
            ) : (
                <p className="text-gray-500">Profile not available yet.</p>
            )}
        </div>
    );
}
