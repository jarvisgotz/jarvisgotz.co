import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  projectType: z.string().trim().min(1).max(50),
  message: z.string().trim().min(1, "Message is required").max(2000),
  // honeypot — bots fill this, humans never see it
  company: z.string().max(0).optional().or(z.literal("")),
});

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid request" }, { status: 400 });
        }

        const parsed = contactSchema.safeParse(body);
        if (!parsed.success) {
          return Response.json(
            { error: "Please check your details and try again." },
            { status: 400 }
          );
        }

        const { name, email, projectType, message } = parsed.data;

        const apiKey = process.env.RESEND_API_KEY;
        const toEmail = process.env.CONTACT_TO_EMAIL ?? "jarvisgotz@gmail.com";
        if (!apiKey) {
          console.error("RESEND_API_KEY is not configured");
          return Response.json(
            { error: "Email service is not configured." },
            { status: 500 }
          );
        }

        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "jarvisgötz.co <onboarding@resend.dev>",
            to: [toEmail],
            reply_to: email,
            subject: `new inquiry — ${name} (${projectType})`,
            html: `
              <h2>new inquiry from jarvisgötz.co</h2>
              <p><strong>name:</strong> ${escapeHtml(name)}</p>
              <p><strong>email:</strong> ${escapeHtml(email)}</p>
              <p><strong>project type:</strong> ${escapeHtml(projectType)}</p>
              <p><strong>message:</strong></p>
              <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
            `,
          }),
        });

        if (!response.ok) {
          const errorBody = await response.text();
          console.error(`Resend failed [${response.status}]: ${errorBody}`);
          return Response.json(
            { error: "Something went wrong sending your inquiry." },
            { status: 502 }
          );
        }

        return Response.json({ ok: true });
      },
    },
  },
});
