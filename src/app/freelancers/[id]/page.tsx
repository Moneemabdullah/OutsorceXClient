"use client";

import { Button } from "@/components/ui/button";
import { useFreelancer } from "@/hooks/useUser";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { use } from "react";

export default function FreelancerDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);
    const { data: freelancer, isLoading } = useFreelancer(id);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
        );
    }

    if (!freelancer) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">
                        Freelancer not found
                    </h1>
                    <Link href="/freelancers">
                        <Button>Back to Freelancers</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="container mx-auto px-4">
                <div className="bg-white rounded-lg border p-6">
                    <h1 className="text-2xl font-bold">{freelancer.name}</h1>
                    <p className="text-gray-600 mt-2">
                        {freelancer.profile?.title || "Freelancer"}
                    </p>
                    {freelancer.profile?.bio && (
                        <p className="mt-4 text-gray-700">
                            {freelancer.profile.bio}
                        </p>
                    )}
                    <p className="mt-4 text-green-600 font-semibold">
                        ${freelancer.profile?.hourlyRate || 0}/hr
                    </p>
                </div>
            </div>
        </div>
    );
}
