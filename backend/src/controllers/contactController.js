import nodemailer from "nodemailer";
import { Contact } from "../model/contact.js";
import dotenv from "dotenv";
dotenv.config();

export const submitContact = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ success: false, error: "All fields are required" });
  }

  try {
    // Save to MongoDB
    const contact = new Contact({ name, email, message });
    await contact.save();

    // Send email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: email,
      to: process.env.ADMIN_EMAIL,
      subject: `New Contact from ${name}`,
      text: message,
      replyTo: email,
    });

    return res.json({
      success: true,
      message: "Message sent & saved successfully!",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};
