"use client";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useAuth";
import { useAuthStore } from "@/store";
import { Menu, MoonStar, SunMedium, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/jobs", label: "Find Jobs" },
    { href: "/freelancers", label: "Find Freelancers" },
];

export function Navbar() {
    const pathname = usePathname();
    const { isAuthenticated } = useAuthStore();
    const logoutMutation = useLogout();
    const { resolvedTheme, setTheme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold shadow-sm">
                        OX
                    </span>
                    <span className="text-lg font-semibold tracking-tight">
                        OutSourceX
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors hover:bg-muted ${
                                pathname === link.href
                                    ? "bg-muted text-foreground"
                                    : "text-muted-foreground"
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                            setTheme(
                                (resolvedTheme ?? "light") === "dark"
                                    ? "light"
                                    : "dark",
                            )
                        }
                        aria-label="Toggle theme"
                    >
                        <SunMedium className="h-4 w-4 dark:hidden" />
                        <MoonStar className="hidden h-4 w-4 dark:block" />
                    </Button>

                    {isAuthenticated ? (
                        <>
                            <Link href="/dashboard" className="hidden sm:block">
                                <Button variant="ghost">Dashboard</Button>
                            </Link>
                            <Button
                                variant="outline"
                                onClick={() => logoutMutation.mutate()}
                                className="hidden sm:inline-flex"
                            >
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="hidden sm:block">
                                <Button variant="ghost">Login</Button>
                            </Link>
                            <Link href="/register" className="hidden sm:block">
                                <Button>Get Started</Button>
                            </Link>
                        </>
                    )}

                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setMobileMenuOpen((value) => !value)}
                        aria-label="Toggle navigation"
                    >
                        {mobileMenuOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Menu className="h-5 w-5" />
                        )}
                    </Button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className="border-t border-border/70 bg-background md:hidden">
                    <div className="container mx-auto flex flex-col gap-2 px-4 py-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                                    pathname === link.href
                                        ? "bg-muted text-foreground"
                                        : "text-muted-foreground hover:bg-muted"
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {isAuthenticated ? (
                            <Button
                                variant="outline"
                                onClick={() => {
                                    logoutMutation.mutate();
                                    setMobileMenuOpen(false);
                                }}
                            >
                                Logout
                            </Button>
                        ) : (
                            <div className="grid grid-cols-2 gap-2 pt-2">
                                <Link
                                    href="/login"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                    >
                                        Login
                                    </Button>
                                </Link>
                                <Link
                                    href="/register"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <Button className="w-full">Join</Button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
