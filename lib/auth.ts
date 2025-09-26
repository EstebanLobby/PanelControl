import { NextAuthOptions } from "next-auth"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/db"

export const authOptions: NextAuthOptions = {
  // adapter: PrismaAdapter(prisma), // Comentado para demo sin DB
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "admin@hotelnotifyhub.com"
        },
        password: {
          label: "Contraseña",
          type: "password"
        }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email y contraseña son requeridos")
        }

        // Demo mode - hardcoded credentials
        if (credentials.email === "admin@hotelnotifyhub.com" && credentials.password === "admin123") {
          return {
            id: "demo-user-id",
            email: "admin@hotelnotifyhub.com",
            name: "Administrador Demo",
            role: "ADMIN",
          }
        }

        throw new Error("Credenciales incorrectas")
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.sub!
        session.user.role = token.role
      }
      return session
    },
  },
  events: {
    async signIn({ user, account, profile }) {
      // Log successful sign in
      console.log(`User ${user.email} signed in successfully`)
    },
    async signOut({ session, token }) {
      // Log sign out
      console.log(`User signed out`)
    },
  },
}
