import { betterAuth } from "better-auth";
import { db, mongo_client } from "#lib/server/mongo";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client:mongo_client,
  }),

  trustedOrigins: [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://developing-the-interactive-web-home-five.vercel.app",
  "https://developing-the-interactive-web-h-git-491ca4-nimisha-s-workspace.vercel.app",
]
  
  advanced: {
    database: {
      joins: true,
    },
  },

  plugins: [sveltekitCookies(getRequestEvent)],

  emailAndPassword: { 
    enabled: true, 
  }
});