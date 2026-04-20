"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForgotPassword } from "@/hooks/useAuth";
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function ForgotPasswordPage() {
    const [success, setSuccess] = useState(false);
    const forgotPassword = useForgotPassword();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordInput>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = (data: ForgotPasswordInput) => {
        forgotPassword.mutate(data.email, {
            onSuccess: () => setSuccess(true),
        });
    };

    if (success) {
        return (
            <Dialog open onOpenChange={() => undefined}>
                <DialogContent className="max-w-lg bg-card/95 backdrop-blur-xl">
                    <DialogClose />
                    <DialogHeader>
                        <DialogTitle>Check Your Email</DialogTitle>
                        <DialogDescription>
                            We&apos;ve sent you a password reset link.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="pt-2 text-center">
                        <Link
                            href="/login"
                            className="text-blue-600 hover:underline"
                        >
                            Back to Login
                        </Link>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    return (
        <Dialog open onOpenChange={() => undefined}>
            <DialogContent className="max-w-lg bg-card/95 backdrop-blur-xl">
                <DialogClose />
                <DialogHeader>
                    <DialogTitle>Forgot Password?</DialogTitle>
                    <DialogDescription>
                        Enter your email and we&apos;ll send you a reset link
                    </DialogDescription>
                </DialogHeader>
                <div className="pt-2">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
                    >
                        <div className="space-y-2">
                            <Input
                                {...register("email")}
                                type="email"
                                placeholder="Email"
                                disabled={forgotPassword.isPending}
                            />
                            {errors.email && (
                                <p className="text-sm text-red-600">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={forgotPassword.isPending}
                        >
                            {forgotPassword.isPending
                                ? "Sending..."
                                : "Send Reset Link"}
                        </Button>
                    </form>
                    <p className="mt-4 text-center text-sm text-gray-600">
                        Remember your password?{" "}
                        <Link
                            href="/login"
                            className="text-blue-600 hover:underline"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
