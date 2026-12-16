import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const url = process.env.MONGODB_URL
console.log(url);

if(!url) throw new Error ("MongoDB_URl is not set")
const client = new MongoClient(url);

const db = client.db();

export const auth = betterAuth({
  emailAndPassword: { 
    enabled: true, 
  }, 
  database: mongodbAdapter(db, {
    client,
  }),
});