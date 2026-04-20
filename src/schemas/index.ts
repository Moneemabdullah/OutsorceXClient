import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z
    .object({
        name: z.string().min(2, "Name must be at least 2 characters"),
        email: z.string().email("Invalid email address"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        confirmPassword: z.string(),
        role: z.enum(["CLIENT", "FREELANCER"]),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

export const forgotPasswordSchema = z.object({
    email: z.string().email("Invalid email address"),
});

export const resetPasswordSchema = z
    .object({
        password: z.string().min(6, "Password must be at least 6 characters"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

export const jobSchema = z.object({
    title: z.string().min(5, "Title must be at least 5 characters"),
    description: z
        .string()
        .min(20, "Description must be at least 20 characters"),
    budget: z.number().min(1, "Budget must be at least 1"),
    duration: z.string().min(1, "Duration is required"),
    category: z.string().min(1, "Category is required"),
    skills: z.array(z.string()).min(1, "At least one skill is required"),
});

export const proposalSchema = z.object({
    coverLetter: z
        .string()
        .min(50, "Cover letter must be at least 50 characters"),
    bidAmount: z.number().min(1, "Bid amount must be at least 1"),
    estimatedDuration: z.string().min(1, "Estimated duration is required"),
});

export const profileSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    title: z.string().optional(),
    bio: z.string().max(500, "Bio must be less than 500 characters").optional(),
    hourlyRate: z.number().optional(),
    skills: z.array(z.string()).optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type JobInput = z.infer<typeof jobSchema>;
export type ProposalInput = z.infer<typeof proposalSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
