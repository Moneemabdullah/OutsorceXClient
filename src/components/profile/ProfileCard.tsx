import { Button } from "@/components/ui/button";
import { UserProfile } from "@/types";
import { MapPin, Star } from "lucide-react";
import Link from "next/link";

interface ProfileCardProps {
    profile: UserProfile;
}

export function ProfileCard({ profile }: ProfileCardProps) {
    return (
        <div className="bg-white rounded-lg shadow-sm p-6 border">
            <div className="flex items-start gap-4">
                <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-2xl font-bold text-gray-500">U</span>
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold">
                        {profile.title || "Professional"}
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">
                            {profile.rating?.toFixed(1) || "0.0"}
                        </span>
                        <span className="text-gray-500">
                            ({profile.completedJobs || 0} jobs)
                        </span>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            Location
                        </span>
                    </div>
                </div>
            </div>

            {profile.bio && <p className="text-gray-600 mt-4">{profile.bio}</p>}

            {profile.skills && profile.skills.length > 0 && (
                <div className="mt-4">
                    <h4 className="text-sm font-medium mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                        {profile.skills.map((skill) => (
                            <span
                                key={skill}
                                className="text-xs bg-gray-100 px-2 py-1 rounded"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex items-center justify-between mt-6 pt-4 border-t">
                <div>
                    <span className="text-xl font-bold text-green-600">
                        ${profile.hourlyRate || 0}
                    </span>
                    <span className="text-sm text-gray-500">/hr</span>
                </div>
                <Link href={"/freelancers/" + profile.userId}>
                    <Button size="sm">View Profile</Button>
                </Link>
            </div>
        </div>
    );
}
