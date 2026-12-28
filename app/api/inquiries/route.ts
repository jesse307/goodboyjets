import { NextRequest, NextResponse } from "next/server";
import { inquirySchema, type InquiryPayload } from "@/lib/inquiry";

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Send a valid JSON inquiry." },
      { status: 400 },
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Please check the form fields and try again.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const payload: InquiryPayload = {
    ...parsed.data,
    phone: parsed.data.phone || undefined,
    tripNotes: parsed.data.tripNotes || undefined,
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
    source: "goodboyjets.com",
    siteRole: "marketing-informational",
  };

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (!webhookUrl) {
    console.info(
      "[inquiries] LEAD_WEBHOOK_URL is not configured; inquiry accepted without forwarding.",
      { id: payload.id },
    );
    return NextResponse.json(
      {
        success: true,
        inquiryId: payload.id,
        forwarded: false,
      },
      { status: 201 },
    );
  }

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!webhookResponse.ok) {
      console.error("[inquiries] Webhook responded with a non-success status.", {
        id: payload.id,
        status: webhookResponse.status,
      });
      return NextResponse.json(
        {
          success: false,
          error:
            "Your inquiry was received by the site, but forwarding failed. Please try again.",
        },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("[inquiries] Webhook request failed.", {
      id: payload.id,
      message: error instanceof Error ? error.message : "unknown error",
    });
    return NextResponse.json(
      {
        success: false,
        error:
          "Your inquiry could not be forwarded. Please try again in a moment.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json(
    {
      success: true,
      inquiryId: payload.id,
      forwarded: true,
    },
    { status: 201 },
  );
}
