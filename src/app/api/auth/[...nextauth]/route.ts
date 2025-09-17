import NextAuth from "next-auth";
import Keycloak from "next-auth/providers/keycloak";

declare module "next-auth" {
  interface Session {
    user: {
      id: string | null;
      username: string | null;
      email: string | null;
      roles: string[];
    };
    accessTokenExpires: number;
    accessToken: string;
    refreshToken: string;
    error?: string;
  }
  interface User {
    id: string | null;
    username: string | null;
    roles: string[];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken: string;
    refreshToken: string;
    expiresAt: number;
    error?: string;
    user?: {
      id: string | null;
      username: string | null;
      email: string | null;
      roles: string[];
    };
  }
}

const handler = NextAuth({
  providers: [
    Keycloak({
      clientId: process.env.KEYCLOAK_ID!,
      clientSecret: process.env.KEYCLOAK_SECRET!,
      issuer: process.env.KEYCLOAK_ISSUER!,
      authorization: {
        params: {
          prompt: "login",
        },
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token!;
        token.refreshToken = account.refresh_token!;

        const payload = JSON.parse(
          Buffer.from(account.access_token!.split(".")[1], "base64").toString()
        );

        // Fetch user profile from backend API
        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/user/profile`, {
            headers: {
              'Authorization': `Bearer ${account.access_token}`,
              'Content-Type': 'application/json'
            }
          });
          
          if (response.ok) {
            const userData = await response.json();
            token.user = {
              slug: userData.user?.slug || null,
              uuid: userData.user?.uuid || payload.sub || null,
              userName: userData.user?.userName || payload.preferred_username || null,
              gender: userData.user?.gender || null,
              email: userData.user?.email || payload.email || null,
              fullName: userData.user?.fullName || null,
              firstName: userData.user?.firstName || null,
              lastName: userData.user?.lastName || null,
              imageUrl: userData.user?.imageUrl || null,
              status: userData.user?.status || null,
              createDate: userData.user?.createDate || null,
              updateDate: userData.user?.updateDate || null,
              bio: userData.user?.bio || null,
              address: userData.user?.address || null,
              contactNumber: userData.user?.contactNumber || null,
              telegramId: userData.user?.telegramId || null,
              isUser: userData.user?.isUser || false,
              isAdmin: userData.user?.isAdmin || false,
              isStudent: userData.user?.isStudent || false,
              isAdvisor: userData.user?.isAdvisor || false,
              roles: [
                ...(payload.realm_access?.roles || []),
                ...(payload.resource_access?.[process.env.KEYCLOAK_CLIENT_ID!]?.roles || []),
              ],
              student: userData.student || null,
              adviser: userData.adviser || null
            };
          } else {
            // Fallback to token data if API call fails
            token.user = {
              slug: null,
              uuid: payload.sub || null,
              userName: payload.preferred_username || null,
              gender: null,
              email: payload.email || null,
              fullName: null,
              firstName: null,
              lastName: null,
              imageUrl: null,
              status: null,
              createDate: null,
              updateDate: null,
              bio: null,
              address: null,
              contactNumber: null,
              telegramId: null,
              isUser: false,
              isAdmin: false,
              isStudent: false,
              isAdvisor: false,
              roles: [
                ...(payload.realm_access?.roles || []),
                ...(payload.resource_access?.[process.env.KEYCLOAK_CLIENT_ID!]?.roles || []),
              ],
              student: null,
              adviser: null
            };
          }
        } catch (error) {
          console.error('Failed to fetch user profile:', error);
          // Fallback to token data
          token.user = {
            slug: null,
            uuid: payload.sub || null,
            userName: payload.preferred_username || null,
            gender: null,
            email: payload.email || null,
            fullName: null,
            firstName: null,
            lastName: null,
            imageUrl: null,
            status: null,
            createDate: null,
            updateDate: null,
            bio: null,
            address: null,
            contactNumber: null,
            telegramId: null,
            isUser: false,
            isAdmin: false,
            isStudent: false,
            isAdvisor: false,
            roles: [
              ...(payload.realm_access?.roles || []),
              ...(payload.resource_access?.[process.env.KEYCLOAK_CLIENT_ID!]?.roles || []),
            ],
            student: null,
            adviser: null
          };
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.user = token.user;
      session.accessToken = token.accessToken as string;
      session.refreshToken = token.refreshToken as string;
      session.accessTokenExpires = token.exp as number;
      return session;
    },
  },
  debug: true,
  secret: process.env.AUTH_SECRET,
});

export { handler as GET, handler as POST };
