"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProposals } from "@/hooks/useProposals";

export default function DashboardProposalsPage() {
    const { data: proposals = [], isLoading } = useProposals();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Proposals</h1>
            <Card>
                <CardHeader>
                    <CardTitle>My Proposals</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading && (
                        <p className="text-gray-500">Loading proposals...</p>
                    )}
                    {!isLoading && proposals.length === 0 && (
                        <p className="text-gray-500">No proposals found.</p>
                    )}
                    {!isLoading && proposals.length > 0 && (
                        <div className="space-y-3">
                            {proposals.map((proposal) => (
                                <div
                                    key={proposal.id}
                                    className="rounded border p-3"
                                >
                                    <p className="font-medium">
                                        Bid: $
                                        {proposal.bidAmount.toLocaleString()}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Status: {proposal.status}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
