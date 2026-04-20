"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMyJobs } from "@/hooks/useJobs";
import Link from "next/link";

export default function DashboardJobsPage() {
    const { data: jobs = [], isLoading } = useMyJobs();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">My Jobs</h1>
                <Link href="/jobs">
                    <Button>Browse Public Jobs</Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Jobs</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading && (
                        <p className="text-gray-500">Loading jobs...</p>
                    )}
                    {!isLoading && jobs.length === 0 && (
                        <p className="text-gray-500">No jobs found.</p>
                    )}
                    {!isLoading && jobs.length > 0 && (
                        <div className="space-y-3">
                            {jobs.map((job) => (
                                <Link
                                    key={job.id}
                                    href={`/jobs/${job.id}`}
                                    className="block rounded border p-3 hover:bg-gray-50"
                                >
                                    <p className="font-medium">{job.title}</p>
                                    <p className="text-sm text-gray-500">
                                        ${job.budget.toLocaleString()}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
