import { createServerFn } from "@tanstack/react-start";

import { contactSubmissionSchema } from "./contact.schema";

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const submissionId = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id: submissionId,
      name: data.name,
      email: data.email,
      message: data.message,
    });

    if (error) {
      console.error("Contact submission failed to save.", error.code);
      throw new Error("Unable to submit your message right now. Please try again.");
    }

    if (data.trap) return { ok: true };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const notification = await notifyOwner(
      {
        subject: "New portfolio contact message",
        text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `portfolio-contact-${submissionId}`,
      },
    );

    console.log("owner notification", JSON.stringify(notification));
    return { ok: true };
  });