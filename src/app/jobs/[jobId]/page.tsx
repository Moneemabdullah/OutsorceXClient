"use client";

import { Button } from "@/components/ui/button";
import { JOB_DURATIONS } from "@/constants";
import { useJob } from "@/hooks/useJobs";
import { ArrowLeft, Clock, Loader2, User } from "lucide-react";
import Link from "next/link";
import { use } from "react";

export default function JobDetailPage({
    params,
}: {
    params: Promise<{ jobId: string }>;
}) {
    const { jobId } = use(params);
    const { data: job, isLoading, error } = useJob(jobId);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Job not found</h1>
                    <Link href="/jobs">
                        <Button>Back to Jobs</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-white border-b">
                <div className="container mx-auto px-4 py-4">
                    <Link
                        href="/jobs"
                        className="flex items-center text-gray-600 hover:text-blue-600"
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" /> Back to Jobs
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <span className="text-sm text-blue-600 font-medium">
                                {job.category}
                            </span>
                            <h1 className="text-2xl font-bold mt-2">
                                {job.title}
                            </h1>
                            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {JOB_DURATIONS.find(
                                        (d) => d.value === job.duration,
                                    )?.label || job.duration}
                                </span>
                                <span>
                                    Posted{" "}
                                    {new Date(
                                        job.createdAt,
                                    ).toLocaleDateString()}
                                </span>
                                {job.proposalCount !== undefined && (
                                    <span>{job.proposalCount} proposals</span>
                                )}
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-lg font-semibold mb-4">
                                Job Description
                            </h2>
                            <p className="text-gray-600 whitespace-pre-line">
                                {job.description}
                            </p>
                        </div>

                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h2 className="text-lg font-semibold mb-4">
                                Skills Required
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {job.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-gray-100 px-3 py-1 rounded-full text-sm"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="font-semibold mb-4">Budget</h3>
                            <p className="text-2xl font-bold text-green-600">
                                ${job.budget.toLocaleString()}
                            </p>
                            <p className="text-sm text-gray-500">Fixed Price</p>
                        </div>

                        {job.client && (
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="font-semibold mb-4">
                                    About the Client
                                </h3>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                        <User className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <div>
                                        <p className="font-medium">
                                            {job.client.name}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <Link href={`/dashboard/proposals?jobId=${job.id}`}>
                            <Button className="w-full" size="lg">
                                Apply Now
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
