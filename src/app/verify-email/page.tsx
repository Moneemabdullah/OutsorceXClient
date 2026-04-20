/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { useVerifyEmail } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function VerifyEmailPage() {
    const searchParams = useSearchParams();
    const emailFromQuery = searchParams.get("email") || "";
    const verifyEmail = useVerifyEmail();
    const [email, setEmail] = useState(emailFromQuery);
    const [otp, setOtp] = useState("");
    const [status, setStatus] = useState<
        "idle" | "loading" | "success" | "error"
    >("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const onVerify = async () => {
        if (!email || !otp) {
            setStatus("error");
            setErrorMsg("Email and OTP are required");
            return;
        }

        setStatus("loading");
        setErrorMsg("");

        try {
            await verifyEmail.mutateAsync({ email, otp });
            setStatus("success");
        } catch (err: any) {
            setStatus("error");
            setErrorMsg(err?.response?.data?.message || "Verification failed");
        }
    };

    return (
        <Dialog open onOpenChange={() => undefined}>
            <DialogContent className="max-w-lg bg-card/95 backdrop-blur-xl">
                <DialogClose />
                <DialogHeader>
                    <DialogTitle>Email Verification</DialogTitle>
                    <DialogDescription>
                        Enter the OTP sent to your email
                    </DialogDescription>
                </DialogHeader>
                <div className="pt-2">
                    {(status === "idle" || status === "error") && (
                        <div className="space-y-4">
                            <Input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={verifyEmail.isPending}
                            />
                            <Input
                                placeholder="OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                disabled={verifyEmail.isPending}
                            />
                            <Button
                                className="w-full"
                                onClick={onVerify}
                                disabled={verifyEmail.isPending}
                            >
                                Verify Email
                            </Button>
                            {status === "error" && (
                                <p className="text-red-600 text-sm text-center">
                                    {errorMsg}
                                </p>
                            )}
                        </div>
                    )}

                    {status === "loading" && (
                        <div className="flex items-center justify-center py-8">
                            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                        </div>
                    )}

                    {status === "success" && (
                        <div className="text-center">
                            <p className="text-green-600 mb-4">
                                Email verified successfully!
                            </p>
                            <Link href="/login">
                                <Button>Go to Login</Button>
                            </Link>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
