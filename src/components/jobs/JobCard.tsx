import { JOB_DURATIONS } from "@/constants";
import { Job } from "@/types";
import { Clock } from "lucide-react";
import Link from "next/link";

interface JobCardProps {
    job: Job;
}

export function JobCard({ job }: JobCardProps) {
    return (
        <Link href={"/jobs/" + job.id}>
            <div className="bg-white rounded-lg shadow-sm p-6 border hover:shadow-md transition">
                <div className="flex justify-between items-start">
                    <div>
                        <span className="text-sm text-blue-600 font-medium">
                            {job.category}
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900 mt-1">
                            {job.title}
                        </h3>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-semibold text-green-600">
                            ${job.budget.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500">Fixed Price</p>
                    </div>
                </div>

                <p className="text-gray-600 mt-3 line-clamp-2">
                    {job.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                    {job.skills.slice(0, 4).map((skill) => (
                        <span
                            key={skill}
                            className="text-xs bg-gray-100 px-2 py-1 rounded"
                        >
                            {skill}
                        </span>
                    ))}
                    {job.skills.length > 4 && (
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                            +{job.skills.length - 4}
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {JOB_DURATIONS.find((d) => d.value === job.duration)
                            ?.label || job.duration}
                    </span>
                    <span>
                        Posted {new Date(job.createdAt).toLocaleDateString()}
                    </span>
                </div>
            </div>
        </Link>
    );
}
