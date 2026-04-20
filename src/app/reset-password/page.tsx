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
import { useResetPassword } from "@/hooks/useAuth";
import { resetPasswordSchema, type ResetPasswordInput } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function ResetPasswordPage() {
    const [success, setSuccess] = useState(false);
    const resetPassword = useResetPassword();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetPasswordInput>({
        resolver: zodResolver(resetPasswordSchema),
    });

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");

    const onSubmit = (data: ResetPasswordInput) => {
        if (!email || !otp) return;
        resetPassword.mutate(
            { email, otp, password: data.password },
            { onSuccess: () => setSuccess(true) },
        );
    };

    if (success) {
        return (
            <Dialog open onOpenChange={() => undefined}>
                <DialogContent className="max-w-lg bg-card/95 backdrop-blur-xl">
                    <DialogClose />
                    <DialogHeader>
                        <DialogTitle>Password Reset</DialogTitle>
                        <DialogDescription>
                            Your password has been reset successfully.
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
                    <DialogTitle>Reset Password</DialogTitle>
                    <DialogDescription>
                        Enter your email, OTP, and new password
                    </DialogDescription>
                </DialogHeader>
                <div className="pt-2">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
                    >
                        <div className="space-y-2">
                            <Input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={resetPassword.isPending}
                            />
                        </div>
                        <div className="space-y-2">
                            <Input
                                placeholder="OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                disabled={resetPassword.isPending}
                            />
                        </div>
                        <div className="space-y-2">
                            <Input
                                {...register("password")}
                                type="password"
                                placeholder="New Password"
                                disabled={resetPassword.isPending}
                            />
                            {errors.password && (
                                <p className="text-sm text-red-600">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Input
                                {...register("confirmPassword")}
                                type="password"
                                placeholder="Confirm New Password"
                                disabled={resetPassword.isPending}
                            />
                            {errors.confirmPassword && (
                                <p className="text-sm text-red-600">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={resetPassword.isPending}
                        >
                            {resetPassword.isPending
                                ? "Resetting..."
                                : "Reset Password"}
                        </Button>
                    </form>
                </div>
            </DialogContent>
        </Dialog>
    );
}
