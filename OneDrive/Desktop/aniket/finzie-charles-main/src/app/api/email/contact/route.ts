import ContactEmailTemplate from "@/components/app/contact-email-template";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

if (!process.env.RESEND_API_KEY) {
  throw new Error("Missing RESEND_API_KEY environment variable");
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 },
      );
    }

    const { data, error } = await resend.emails.send({
      from: "tphr@theopraxhr.com",
      to: "tphr@theopraxhr.com",
      subject: "New Contact Form Submission",
      react: ContactEmailTemplate({ name, email, message }),
    });

    if (error) {
      console.error("Resend API Error:", error);
      return NextResponse.json(
        { message: "Failed to send email", error: error.message },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        message: "Email sent successfully",
        data,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json(
      { message: "Internal server error while sending email" },
      { status: 500 },
    );
  }
}
