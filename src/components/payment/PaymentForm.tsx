"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    CardElement,
    Elements,
    useElements,
    useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import {
    AlertCircle,
    CheckCircle,
    Clock,
    CreditCard,
    Lock,
} from "lucide-react";
import { useState } from "react";

const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "",
);

interface PaymentFormProps {
    amount: number;
    onSuccess?: () => void;
    onError?: (error: string) => void;
}

function PaymentFormInner({ amount, onSuccess, onError }: PaymentFormProps) {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);
    const [succeeded, setSucceeded] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setProcessing(true);
        setError(null);

        const cardElement = elements.getElement(CardElement);
        if (!cardElement) {
            setProcessing(false);
            return;
        }

        const { error: stripeError } = await stripe.createPaymentMethod({
            type: "card",
            card: cardElement,
        });

        if (stripeError) {
            setError(stripeError.message || "Payment failed");
            setProcessing(false);
            onError?.(stripeError.message || "Payment failed");
        } else {
            setSucceeded(true);
            setProcessing(false);
            onSuccess?.();
        }
    };

    if (succeeded) {
        return (
            <div className="text-center py-8">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-600">
                    Payment Successful!
                </h3>
                <p className="text-gray-600 mt-2">
                    Your payment of ${amount.toLocaleString()} has been
                    processed.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-lg">
                    <AlertCircle className="h-4 w-4" />
                    <p className="text-sm">{error}</p>
                </div>
            )}

            <div className="p-4 border rounded-lg bg-gray-50">
                <CardElement
                    options={{
                        style: {
                            base: {
                                fontSize: "16px",
                                color: "#424770",
                                "::placeholder": { color: "#aab7c4" },
                            },
                        },
                    }}
                />
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
                <Lock className="h-4 w-4" />
                <span>Your payment is secure and encrypted</span>
            </div>

            <Button
                type="submit"
                className="w-full"
                disabled={!stripe || processing}
            >
                {processing
                    ? "Processing..."
                    : `Pay $${amount.toLocaleString()}`}
            </Button>
        </form>
    );
}

export function PaymentForm(props: PaymentFormProps) {
    return (
        <Elements stripe={stripePromise}>
            <PaymentFormInner {...props} />
        </Elements>
    );
}

interface EscrowStatusProps {
    status: "pending" | "in_escrow" | "released" | "refunded";
    amount: number;
}

export function EscrowStatus({ status, amount }: EscrowStatusProps) {
    const statusConfig = {
        pending: {
            label: "Pending",
            color: "bg-yellow-100 text-yellow-700",
            icon: Clock,
        },
        in_escrow: {
            label: "In Escrow",
            color: "bg-blue-100 text-blue-700",
            icon: Lock,
        },
        released: {
            label: "Released",
            color: "bg-green-100 text-green-700",
            icon: CheckCircle,
        },
        refunded: {
            label: "Refunded",
            color: "bg-gray-100 text-gray-700",
            icon: CreditCard,
        },
    };

    const config = statusConfig[status];
    const Icon = config.icon;

    return (
        <Card>
            <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-600">Payment Status</p>
                        <p className="text-lg font-semibold mt-1">
                            ${amount.toLocaleString()}
                        </p>
                    </div>
                    <span
                        className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${config.color}`}
                    >
                        <Icon className="h-4 w-4" />
                        {config.label}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
