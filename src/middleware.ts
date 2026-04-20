import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const protectedRoutes = ["/dashboard", "/chat", "/profile"];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const token =
        request.cookies.get("accessToken")?.value ||
        request.cookies.get("better-auth-session-token")?.value;
    const userRole = request.cookies.get("user_role")?.value?.toUpperCase();

    const isProtectedRoute = protectedRoutes.some((route) =>
        pathname.startsWith(route),
    );
    if (isProtectedRoute && !token) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
    }

    if (pathname.startsWith("/dashboard") && token) {
        if (
            userRole === "FREELANCER" &&
            pathname.startsWith("/dashboard/client")
        ) {
            return NextResponse.redirect(
                new URL("/dashboard/freelancer", request.url),
            );
        }
        if (
            userRole === "CLIENT" &&
            pathname.startsWith("/dashboard/freelancer")
        ) {
            return NextResponse.redirect(
                new URL("/dashboard/client", request.url),
            );
        }
        if (
            (userRole === "ADMIN" || userRole === "SUPER_ADMIN") &&
            !pathname.startsWith("/dashboard/admin")
        ) {
            return NextResponse.redirect(
                new URL("/dashboard/admin", request.url),
            );
        }
    }

    if ((pathname === "/login" || pathname === "/register") && token) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
