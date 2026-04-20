/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMyContracts } from "@/hooks/useContracts";
import { useMyJobs } from "@/hooks/useJobs";
import { useNotifications } from "@/hooks/useNotifications";
import { useDashboard } from "@/hooks/useUser";
import { useAuthStore } from "@/store";
import {
    Briefcase,
    DollarSign,
    FileText,
    Loader2,
    MessageSquare,
} from "lucide-react";
import Link from "next/link";

export default function DashboardHome() {
    const { user } = useAuthStore();

    const { data: jobsData, isLoading: jobsLoading } = useMyJobs();
    const { data: contractsData, isLoading: contractsLoading } =
        useMyContracts();
    const { data: dashboardData, isLoading: dashboardLoading } = useDashboard();
    const { data: notificationsData, isLoading: notificationsLoading } =
        useNotifications();

    const activeJobsCount = jobsData?.length || 0;
    const activeContractsCount = contractsData?.length || 0;
    const totalEarnings =
        Number(
            dashboardData?.totals?.totalEarnings ||
                dashboardData?.totals?.totalSpent ||
                dashboardData?.totals?.totalSystemRevenue,
        ) || 0;
    const unreadNotifications = notificationsData?.unreadCount || 0;

    const stats =
        user?.role === "FREELANCER"
            ? [
                  {
                      label: "Active Jobs",
                      value: activeContractsCount,
                      icon: Briefcase,
                      color: "text-blue-600",
                  },
                  {
                      label: "Total Jobs",
                      value: activeJobsCount,
                      icon: FileText,
                      color: "text-purple-600",
                  },
                  {
                      label: "Earnings",
                      value: `$${totalEarnings.toLocaleString()}`,
                      icon: DollarSign,
                      color: "text-green-600",
                  },
                  {
                      label: "Notifications",
                      value: unreadNotifications,
                      icon: MessageSquare,
                      color: "text-orange-600",
                  },
              ]
            : [
                  {
                      label: "Active Jobs",
                      value: activeJobsCount,
                      icon: Briefcase,
                      color: "text-blue-600",
                  },
                  {
                      label: "Proposals",
                      value: 0,
                      icon: FileText,
                      color: "text-purple-600",
                  },
                  {
                      label: "Total Spent",
                      value: `$${totalEarnings.toLocaleString()}`,
                      icon: DollarSign,
                      color: "text-green-600",
                  },
                  {
                      label: "Notifications",
                      value: unreadNotifications,
                      icon: MessageSquare,
                      color: "text-orange-600",
                  },
              ];

    const isLoading =
        jobsLoading ||
        contractsLoading ||
        dashboardLoading ||
        notificationsLoading;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold">
                    Welcome back, {user?.name || "User"}!
                </h1>
                <p className="text-gray-600">
                    Here is what is happening with your account
                </p>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <Card key={index}>
                                <CardContent className="pt-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm text-gray-600">
                                                {stat.label}
                                            </p>
                                            <p className="text-2xl font-bold mt-1">
                                                {stat.value}
                                            </p>
                                        </div>
                                        <div
                                            className={`p-3 rounded-full bg-gray-100 ${stat.color}`}
                                        >
                                            <stat.icon className="h-6 w-6" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">
                                    Recent Jobs
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                {jobsData && jobsData.length > 0 ? (
                                    <div className="space-y-4">
                                        {jobsData
                                            .slice(0, 5)
                                            .map((job: any) => (
                                                <div
                                                    key={job.id}
                                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                                >
                                                    <div>
                                                        <p className="font-medium">
                                                            {job.title}
                                                        </p>
                                                        <p className="text-sm text-gray-500">
                                                            $
                                                            {job.budget?.toLocaleString()}
                                                        </p>
                                                    </div>
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                                                            job.status ===
                                                            "open"
                                                                ? "bg-green-100 text-green-700"
                                                                : job.status ===
                                                                    "in_progress"
                                                                  ? "bg-blue-100 text-blue-700"
                                                                  : "bg-gray-100 text-gray-700"
                                                        }`}
                                                    >
                                                        {job.status?.replace(
                                                            "_",
                                                            " ",
                                                        )}
                                                    </span>
                                                </div>
                                            ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 text-center py-4">
                                        No jobs yet
                                    </p>
                                )}
                                <Link
                                    href={
                                        user?.role === "FREELANCER"
                                            ? "/dashboard/browse-jobs"
                                            : "/dashboard/jobs"
                                    }
                                    className="block mt-4 text-center text-blue-600 hover:underline text-sm"
                                >
                                    {user?.role === "FREELANCER"
                                        ? "Browse Jobs"
                                        : "Post a Job"}
                                </Link>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">
                                    Quick Actions
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-2 gap-4">
                                    <Link
                                        href="/dashboard/chat"
                                        className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition"
                                    >
                                        <MessageSquare className="h-8 w-8 mx-auto text-blue-600 mb-2" />
                                        <p className="font-medium text-blue-600">
                                            Messages
                                        </p>
                                    </Link>
                                    <Link
                                        href="/dashboard/contracts"
                                        className="p-4 bg-purple-50 rounded-lg text-center hover:bg-purple-100 transition"
                                    >
                                        <FileText className="h-8 w-8 mx-auto text-purple-600 mb-2" />
                                        <p className="font-medium text-purple-600">
                                            Contracts
                                        </p>
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </>
            )}
        </div>
    );
}
