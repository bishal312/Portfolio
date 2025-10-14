// import { json, type APIEvent } from "solid-start/api";
// import nodemailer from "nodemailer";
// import { connectDB } from "~/lib/db";
// import { Contact } from "~/models/Contact";

// export async function POST({ request }: APIEvent) {
//   try {
//     const body = await request.json();
//     const { name, email, message } = body;

//     if (!name || !email || !message) {
//       return json(
//         { success: false, error: "All fields are required" },
//         { status: 400 }
//       );
//     }

//     // Connect to MongoDB
//     await connectDB();

//     // Save to MongoDB
//     const contact = new Contact({ name, email, message });
//     await contact.save();

//     // Send email
//     try {
//       const transporter = nodemailer.createTransport({
//         service: "gmail",
//         secure: true,
//         auth: {
//           user: process.env.SMTP_USER,
//           pass: process.env.SMTP_PASS,
//         },
//       });

//       await transporter.sendMail({
//         from: `"${name}" <${email}>`,
//         to: process.env.SMTP_USER,
//         subject: `New Contact from ${name}`,
//         text: message,
//       });
//     } catch (mailErr) {
//       console.error("Email sending failed:", mailErr);
//       return json({ success: true, message: "Saved to DB, but email failed." });
//     }

//     return json({
//       success: true,
//       message: "Message sent & saved successfully!",
//     });
//   } catch (err) {
//     console.error("API Error:", err);
//     return json(
//       { success: false, error: (err as Error).message },
//       { status: 500 }
//     );
//   }
// }
