import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); // ✅ MUST be at top

// ✅ Validate env variables early
if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
  console.error("❌ EMAIL CONFIG ERROR: Missing EMAIL_USER or EMAIL_PASS in .env");
  process.exit(1);
}

// ✅ Create transporter (SIMPLIFIED & RELIABLE)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // ✅ App Password (NOT Gmail password)
  },
});

// ✅ Verify transporter connection (runs once)
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ SMTP CONNECTION ERROR:", error);
  } else {
    console.log("✅ Email server is ready to send messages");
  }
});

// ✅ Email function
export const sendEmail = async (to, subject, text) => {
  try {
    console.log("📧 Sending email...");
    console.log("👉 From:", process.env.EMAIL_USER);
    console.log("👉 To:", to);

    const info = await transporter.sendMail({
      from: `"Famouser Orders" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
    });

    console.log("✅ Email sent successfully:", info.response);
    return true;

  } catch (error) {
    console.error("❌ FULL EMAIL ERROR:", error.message);
    return false;
  }
};