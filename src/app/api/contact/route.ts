import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

interface ContactPayload {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  service?: string;
  description?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, status: "invalid_request", message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const businessName = (body.businessName ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const service = (body.service ?? "").trim();
  const description = (body.description ?? "").trim();

  if (!name || !businessName || !email || !phone || !service || !description) {
    return NextResponse.json(
      {
        ok: false,
        status: "validation_error",
        message: "All required fields must be completed.",
      },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      {
        ok: false,
        status: "validation_error",
        message: "Please provide a valid email address.",
      },
      { status: 400 }
    );
  }

  const endpoint =
    process.env.CONTACT_WEBHOOK_URL || siteConfig.contact.formEndpoint;

  if (!endpoint) {
    return NextResponse.json(
      {
        ok: false,
        status: "integration_pending",
        message:
          "Form submission backend integration is pending configuration. Set CONTACT_WEBHOOK_URL or siteConfig.contact.formEndpoint to enable automated delivery.",
      },
      { status: 501 }
    );
  }

  try {
    const upstreamResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        businessName,
        email,
        phone,
        service,
        description,
        source: "RYNEX Website Enquiry",
      }),
    });

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          status: "upstream_error",
          message:
            "The configured submission service returned an error. Please try direct contact options below.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      status: "submitted",
      message: "Your enquiry has been transmitted successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        status: "upstream_error",
        message:
          "Unable to reach the configured submission service right now. Please try direct contact options below.",
      },
      { status: 502 }
    );
  }
}
