"use client";

import { useEffect } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    const handleLogin = async () => {
      // Check if user is already authenticated
      const session = await getSession();
      if (session) {
        router.push("/profile");
        return;
      }

      // Redirect to Keycloak login
      await signIn("keycloak", { 
        callbackUrl: "/profile",
        redirect: true 
      });
    };

    handleLogin();
  }, [router]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Redirecting to Keycloak login...</p>
      </div>
    </div>
  );
}
