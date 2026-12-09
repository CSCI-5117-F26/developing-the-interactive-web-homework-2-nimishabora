import { betterAuth } from "better-auth";
import { db, mongo_client } from "#lib/server/mongo";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { sveltekitCookies } from "better-auth/svelte-kit";
import { getRequestEvent } from "$app/server";
import { BETTER_AUTH_SECRET } from "$app/env/private";

export const auth = betterAuth({
  secret: BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, {
    client:mongo_client,
  }),

  baseURL: {
    allowedHosts: [
      "localhost:5173",
      "localhost:5174",
      "developing-the-interactive-web-home-five.vercel.app",
      "*.vercel.app"
    ],
    protocol: "auto",
    fallback: "https://developing-the-interactive-web-home-five.vercel.app"
  },

  trustedOrigins: [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://developing-the-interactive-web-home-five.vercel.app",
    "https://*.vercel.app"
  ],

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