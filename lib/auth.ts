import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

import { connectDB, client, db } from "./db";

// Ensure client is a Db instance, not a function
export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client: client, // Pass the MongoClient instance directly        
    }),
    emailAndPassword: {
        enabled: true,
    },
    secret: process.env.BETTER_AUTH_SECRET
});