/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { JOB_CATEGORIES, JOB_SKILLS } from "@/constants";
import { useFreelancers } from "@/hooks/useUser";
import { Loader2, Search, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function FreelancersPage() {
    const [search, setSearch] = useState("");
    const [skill, setSkill] = useState("");
    const [category, setCategory] = useState("");

    const { data, isLoading, error } = useFreelancers({
        search: search || undefined,
        skills: skill || undefined,
        category: category || undefined,
    });

    const freelancers = data?.users || [];
    const total = data?.total || 0;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-blue-600 py-12 text-white">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-4">
                        Find Top Freelancers
                    </h1>
                    <p className="text-blue-100">
                        Connect with skilled professionals
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search freelancers..."
                                className="pl-10"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <Select
                            value={skill}
                            onValueChange={(v) => setSkill(v || "")}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Skill" />
                            </SelectTrigger>
                            <SelectContent>
                                {JOB_SKILLS.slice(0, 15).map((s) => (
                                    <SelectItem key={s} value={s}>
                                        {s}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select
                            value={category}
                            onValueChange={(v) => setCategory(v || "")}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Category" />
                            </SelectTrigger>
                            <SelectContent>
                                {JOB_CATEGORIES.map((cat) => (
                                    <SelectItem key={cat} value={cat}>
                                        {cat}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button
                            onClick={() => {
                                setSearch("");
                                setCategory("");
                                setSkill("");
                            }}
                            variant="outline"
                        >
                            Clear Filters
                        </Button>
                    </div>
                </div>

                {isLoading && (
                    <div className="flex items-center justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center">
                        Failed to load freelancers. Please try again.
                    </div>
                )}

                {!isLoading && !error && freelancers.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No freelancers found.
                    </div>
                )}

                {!isLoading && !error && freelancers.length > 0 && (
                    <>
                        <div className="mb-4 text-gray-600">
                            {total} freelancers found
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {freelancers.map((freelancer: any) => (
                                <div
                                    key={freelancer.id}
                                    className="bg-white rounded-lg shadow-sm p-6 border hover:shadow-md transition"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center shrink-0">
                                            {freelancer.avatar ? (
                                                <Image
                                                    src={freelancer.avatar}
                                                    alt={freelancer.name}
                                                    width={64}
                                                    height={64}
                                                    className="w-16 h-16 rounded-full object-cover"
                                                    unoptimized
                                                />
                                            ) : (
                                                <span className="text-xl font-bold text-gray-500">
                                                    {freelancer.name?.[0]}
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-lg truncate">
                                                {freelancer.name}
                                            </h3>
                                            <p className="text-sm text-gray-600">
                                                {freelancer.profile?.title ||
                                                    "Freelancer"}
                                            </p>
                                            {freelancer.profile?.rating && (
                                                <div className="flex items-center gap-1 mt-1">
                                                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                                    <span className="text-sm font-medium">
                                                        {
                                                            freelancer.profile
                                                                .rating
                                                        }
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {freelancer.profile?.skills && (
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {freelancer.profile.skills
                                                .slice(0, 4)
                                                .map((s: string) => (
                                                    <span
                                                        key={s}
                                                        className="text-xs bg-gray-100 px-2 py-1 rounded"
                                                    >
                                                        {s}
                                                    </span>
                                                ))}
                                        </div>
                                    )}

                                    <div className="flex items-center justify-between mt-4 pt-4 border-t">
                                        <div>
                                            <span className="text-lg font-bold text-green-600">
                                                $
                                                {freelancer.profile
                                                    ?.hourlyRate || 0}
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                /hr
                                            </span>
                                        </div>
                                        <Link
                                            href={
                                                "/freelancers/" + freelancer.id
                                            }
                                        >
                                            <Button size="sm">
                                                View Profile
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
