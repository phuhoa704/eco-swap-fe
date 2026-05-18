import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { login, loginWithGoogle } from "@/services/server/auth";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        const res = await login({
          email: credentials?.email as string,
          password: credentials?.password as string,
        });
        if (res?.data?.token) {
          return {
            ...res.data.user,
            accessToken: res.data.token,
          };
        }
        return null;
      },
    }),
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID as string,
      clientSecret: process.env.AUTH_GOOGLE_SECRET as string,
    }),
  ],
  callbacks: {
    async signIn({ user, account }: any) {
      if (account?.provider === "google") {
        try {
          const res = await loginWithGoogle({
            email: user.email as string,
            name: user.name as string,
            image: user.image as string,
          });
          if (res?.data?.token) {
            // Attach the backend token to the NextAuth user object
            // This gets passed directly into the `jwt` callback below
            user.accessToken = res.data.token;
          } else {
            return false; // backend login failed, cancel sign in
          }
        } catch (error) {
          console.error("Google backend login error:", error);
          return false;
        }
      }
      return true;
    },
    async jwt({ token, user, account }: any) {
      // `user` and `account` are only available right after sign-in
      if (account) {
        token.provider = account.provider;
      }
      if (user?.accessToken) {
        token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }: any) {
      session.accessToken = token.accessToken;
      session.provider = token.provider;
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
