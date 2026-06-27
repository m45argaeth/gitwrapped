import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

const ghAuth = { params: { scope: "read:user repo" } };

const githubProvider = GitHub({
  clientId: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  ...ghAuth,
});

export const authConfig = {
  providers: [githubProvider],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      if (nextUrl.pathname.startsWith("/dashboard") || nextUrl.pathname.startsWith("/wrapped")) {
        return !!isLoggedIn;
      }
      return true;
    },
    async jwt({ token, account }) {
      if (account) token.accessToken = account.access_token;
      return token;
    },
    async session({ session, token }) {
      (session as any).accessToken = (token as any).accessToken;
      return session;
    },
  },
  pages: { signIn: "/" },
  secret: process.env.NEXTAUTH_SECRET,
};

const r = NextAuth(authConfig);
export const handlers = r.handlers;
export const auth = r.auth;
export const signIn = r.signIn;
export const signOut = r.signOut;
