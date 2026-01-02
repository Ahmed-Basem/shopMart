import { UserResponseI } from "@/Interfaces";
import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {

  interface Session {
    user: UserResponseI;
    accessToken: string;
  }
  interface User {
    user: UserResponseI;
    token: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends User {}
}
