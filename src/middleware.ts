import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// Define role-based route permissions
const roleRoutes = {
  ADMIN: ["/admin"],
  ADVISER: ["/mentor"],
  STUDENT: ["/student"],
  PUBLIC: ["/profile"],
};

// Protected routes that require authentication
const protectedRoutes = ["/admin", "/mentor", "/student", "/profile"];

// Public routes that don't require authentication
const publicRoutes = [
  "/",
  "/browse",
  "/directory",
  "/auth/signin",
  "/auth/signup",
];

export async function middleware(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const { pathname } = req.nextUrl;

  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Check if route requires authentication
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedRoute) {
    if (!token) {
      const signInUrl = new URL("/api/auth/signin", req.url);
      signInUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(signInUrl);
    }

    const userRole = token.user?.roles;

    // Check if user has permission for this route
    const hasPermission = Object.entries(roleRoutes).some(([role, routes]) => {
      if (userRole?.includes(role)) {
        return routes.some((route) => pathname.startsWith(route));
      }
      return false;
    });

    if (!hasPermission) {
      // Redirect to appropriate dashboard based on role
      const redirectUrl = getRoleBasedRedirect(userRole);
      return NextResponse.redirect(new URL(redirectUrl, req.url));
    }
  }
}

function getRoleBasedRedirect(role: string[] | undefined): string {
  if (!role || role.length === 0) {
    return "/";
  }

  if (role.includes("ADMIN")) {
    return "/admin";
  } else if (role.includes("ADVISER")) {
    return "/mentor";
  } else if (role.includes("STUDENT")) {
    return "/student";
  } else if (role.includes("PUBLIC")) {
    return "/profile";
  } else {
    return "/";
  }
}
