"use client";

import { redirect } from "next/navigation";

export default function LoginPage() {
  const loginUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/keycloak/login`;
  redirect(loginUrl);
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="">Redirect to keycloak.....</div>
    </div>
  );
}
