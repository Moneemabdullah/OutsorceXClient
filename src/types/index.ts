import { User } from "@/store/authStore";

export interface Job {
    id: string;
    title: string;
    description: string;
    budget: number;
    duration: string;
    category: string;
    skills: string[];
    clientId: string;
    client?: User;
    status: "open" | "in_progress" | "completed" | "cancelled";
    createdAt: string;
    updatedAt: string;
    proposalCount?: number;
}

export interface Proposal {
    id: string;
    jobId: string;
    job?: Job;
    freelancerId: string;
    freelancer?: User;
    coverLetter: string;
    bidAmount: number;
    estimatedDuration: string;
    status: "pending" | "accepted" | "rejected";
    createdAt: string;
}

export interface Contract {
    id: string;
    jobId: string;
    job?: Job;
    clientId: string;
    client?: User;
    freelancerId: string;
    freelancer?: User;
    proposalId: string;
    amount: number;
    status: "pending" | "active" | "completed" | "cancelled" | "disputed";
    startDate: string;
    endDate?: string;
    createdAt: string;
}

export interface Payment {
    id: string;
    contractId: string;
    amount: number;
    status: "pending" | "in_escrow" | "released" | "refunded";
    createdAt: string;
    releasedAt?: string;
}

export interface Review {
    id: string;
    contractId: string;
    reviewerId: string;
    revieweeId: string;
    rating: number;
    comment: string;
    createdAt: string;
}

export interface UserProfile {
    id: string;
    userId: string;
    title?: string;
    bio?: string;
    hourlyRate?: number;
    skills?: string[];
    portfolio?: string[];
    rating?: number;
    totalJobs?: number;
    completedJobs?: number;
    earnings?: number;
    joinedAt?: string;
}
