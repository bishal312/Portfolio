// import { APIEvent } from "solid-start/api";
// import { connectDB } from "~/lib/db";
// import MessageModel from "~/models/Message";

// export async function GET(event: APIEvent) {
//   await connectDB();
//   const messages = await MessageModel.find().sort({ createdAt: -1 });
//   return new Response(JSON.stringify(messages), {
//     headers: { "Content-Type": "application/json" },
//   });
// }
