import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";
import { profileData } from "@/data/profile";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message ?? "Please review the form fields and try again.",
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message, website } = parsed.data;

  // Reject automated honeypot submissions cleanly without disclosing detection.
  if (website && website.length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Message received.",
    });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || profileData.contact.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!resendApiKey) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email delivery service (RESEND_API_KEY) is not configured in this environment yet. Messages are never silently discarded—please configure RESEND_API_KEY in .env.local or use the direct email link below.",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio Inquiry] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Resend delivery failed:", res.status, errorText);
      return NextResponse.json(
        {
          ok: false,
          error:
            "The email provider rejected the delivery request. Please verify your Resend domain/API configuration or email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you! Your message has been sent to Babatunde Abidemi Akinbami.",
    });
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "An unexpected network error occurred while contacting the email service. Please email directly.",
      },
      { status: 500 }
    );
  }
}
