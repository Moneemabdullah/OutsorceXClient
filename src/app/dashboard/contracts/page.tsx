"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMyContracts } from "@/hooks/useContracts";

export default function DashboardContractsPage() {
    const { data: contracts = [], isLoading } = useMyContracts();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Contracts</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Active Contracts</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading && (
                        <p className="text-gray-500">Loading contracts...</p>
                    )}
                    {!isLoading && contracts.length === 0 && (
                        <p className="text-gray-500">No contracts found.</p>
                    )}
                    {!isLoading && contracts.length > 0 && (
                        <div className="space-y-3">
                            {contracts.map((contract) => (
                                <div
                                    key={contract.id}
                                    className="rounded border p-3"
                                >
                                    <p className="font-medium">
                                        {contract.job?.title || "Contract"}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Created:{" "}
                                        {new Date(
                                            contract.createdAt,
                                        ).toLocaleDateString()}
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
