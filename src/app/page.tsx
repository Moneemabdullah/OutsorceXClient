"use client";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useJobs } from "@/hooks/useJobs";
import { ArrowRight, Briefcase, Loader2, Shield, Users } from "lucide-react";
import Link from "next/link";

export default function Home() {
    const { data: jobsData, isLoading: jobsLoading } = useJobs({ limit: 3 });
    const featuredJobs = jobsData?.jobs || [];

    return (
        <>
            <Navbar />
            <main>
                <section className="bg-linear-to-b from-blue-50 to-white py-20">
                    <div className="container mx-auto px-4">
                        <div className="max-w-3xl mx-auto text-center">
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                                Find Top Freelancers & Get Work Done
                            </h1>
                            <p className="text-xl text-gray-600 mb-8">
                                Connect with talented professionals from around
                                the world.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/register">
                                    <Button
                                        size="lg"
                                        className="w-full sm:w-auto"
                                    >
                                        Get Started{" "}
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </Link>
                                <Link href="/jobs">
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="w-full sm:w-auto"
                                    >
                                        Browse Jobs
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-20 bg-white">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">
                            How It Works
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: Briefcase,
                                    title: "Post a Job",
                                    desc: "Describe your project",
                                },
                                {
                                    icon: Users,
                                    title: "Get Proposals",
                                    desc: "Receive bids from freelancers",
                                },
                                {
                                    icon: Shield,
                                    title: "Hire & Pay Safely",
                                    desc: "Secure escrow payments",
                                },
                            ].map((step, i) => (
                                <div key={i} className="text-center p-6">
                                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <step.icon className="h-8 w-8 text-blue-600" />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-600">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-20 bg-gray-50">
                    <div className="container mx-auto px-4">
                        <div className="flex justify-between items-center mb-12">
                            <h2 className="text-3xl font-bold">
                                Featured Jobs
                            </h2>
                            <Link href="/jobs">
                                <Button variant="ghost">
                                    View All{" "}
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                        <div className="grid md:grid-cols-3 gap-6">
                            {jobsLoading && (
                                <div className="md:col-span-3 flex justify-center py-6">
                                    <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
                                </div>
                            )}
                            {!jobsLoading && featuredJobs.length === 0 && (
                                <div className="md:col-span-3 text-center text-gray-500 py-6">
                                    No jobs available right now.
                                </div>
                            )}
                            {!jobsLoading &&
                                featuredJobs.map((job) => (
                                    <div
                                        key={job.id}
                                        className="bg-white rounded-lg shadow-sm p-6 border"
                                    >
                                        <span className="text-sm text-blue-600">
                                            {job.category}
                                        </span>
                                        <h3 className="text-lg font-semibold mt-2">
                                            {job.title}
                                        </h3>
                                        <p className="text-green-600 font-semibold">
                                            ${job.budget.toLocaleString()}
                                        </p>
                                    </div>
                                ))}
                        </div>
                    </div>
                </section>

                <section className="py-20 bg-blue-600 text-white">
                    <div className="container mx-auto px-4 text-center">
                        <h2 className="text-3xl font-bold mb-4">
                            Ready to Get Started?
                        </h2>
                        <p className="text-xl mb-8 text-blue-100">
                            Join OutSourceX today
                        </p>
                        <Link href="/register">
                            <Button size="lg" variant="secondary">
                                Sign Up Free
                            </Button>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
