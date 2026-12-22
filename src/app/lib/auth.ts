
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const uri = process.env.MONGO_URI;

if (!uri) {
  throw new Error("Missing MONGO_URI environment variable");
}

const client = new MongoClient(uri, {
  maxPoolSize: 10,
});

const clientPromise = client.connect();

const db = (await clientPromise).db("DorBazar");

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },

    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },

  database: mongodbAdapter(db, {
    client,
  }),
});






// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";
// const uri = process.env.MONGO_URI;
// if (!uri) {
//   throw new Error("Missing MONGO_URI environment variable");
// }
// const client = new MongoClient(uri, {
//   maxPoolSize: 10,
// });
// const clientPromise = client.connect();

// const db = (await clientPromise).db("DorBazar");
// // const client = new MongoClient(process.env.MONGO_URI as string);
// // const db = client.db("DorBazar");

// export const auth = betterAuth({
//   emailAndPassword: {
//     enabled: true,
//     autoSignIn:false
//   },
//   socialProviders: {
//     google: {
//       clientId: process.env.GOOGLE_CLIENT_ID as string,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
//     },
//   },
//   database: mongodbAdapter(db, {
//     client,
//   }),
// });