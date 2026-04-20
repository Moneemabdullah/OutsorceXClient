"use client";

import { Button } from "@/components/ui/button";
import { useCurrentUser, useLogout } from "@/hooks/useAuth";
import { useAuthStore } from "@/store";
import {
    Briefcase,
    FileText,
    LayoutDashboard,
    LogOut,
    Menu,
    MessageSquare,
    User,
    X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const clientNav = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/jobs", label: "My Jobs", icon: Briefcase },
    { href: "/dashboard/proposals", label: "Proposals", icon: FileText },
    { href: "/dashboard/contracts", label: "Contracts", icon: FileText },
    { href: "/dashboard/chat", label: "Messages", icon: MessageSquare },
    { href: "/dashboard/profile", label: "Profile", icon: User },
];

const freelancerNav = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/browse-jobs", label: "Browse Jobs", icon: Briefcase },
    { href: "/dashboard/proposals", label: "My Proposals", icon: FileText },
    { href: "/dashboard/contracts", label: "Contracts", icon: FileText },
    { href: "/dashboard/chat", label: "Messages", icon: MessageSquare },
    { href: "/dashboard/profile", label: "Profile", icon: User },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, isAuthenticated } = useAuthStore();
    const logoutMutation = useLogout();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const { data: currentUser, isLoading } = useCurrentUser();

    const nav =
        (currentUser || user)?.role === "FREELANCER"
            ? freelancerNav
            : clientNav;

    useEffect(() => {
        if (!isLoading && !currentUser && !isAuthenticated) {
            router.push("/login");
        }
    }, [isLoading, currentUser, isAuthenticated, router]);

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white border-b sticky top-0 z-50">
                <div className="container mx-auto px-4">
                    <div className="flex h-16 items-center justify-between">
                        <Link
                            href="/"
                            className="text-xl font-bold text-blue-600"
                        >
                            OutSourceX
                        </Link>

                        <nav className="hidden md:flex items-center gap-6">
                            {nav.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`text-sm font-medium transition-colors hover:text-blue-600 ${pathname === item.href ? "text-blue-600" : "text-gray-600"}`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>

                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => logoutMutation.mutate()}
                            >
                                <LogOut className="h-4 w-4 mr-2" />
                                Logout
                            </Button>
                            <Button
                                variant="ghost"
                                className="md:hidden"
                                onClick={() =>
                                    setMobileMenuOpen(!mobileMenuOpen)
                                }
                            >
                                {mobileMenuOpen ? (
                                    <X className="h-5 w-5" />
                                ) : (
                                    <Menu className="h-5 w-5" />
                                )}
                            </Button>
                        </div>
                    </div>
                </div>

                {mobileMenuOpen && (
                    <nav className="md:hidden border-t p-4 space-y-2 bg-white">
                        {nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-2 p-2 rounded-md ${pathname === item.href ? "bg-blue-50 text-blue-600" : "text-gray-600"}`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                )}
            </header>

            <main className="container mx-auto px-4 py-8">{children}</main>
        </div>
    );
}
