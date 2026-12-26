import { z } from "zod";

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email must be 254 characters or fewer."),
  message: z.string().trim().min(1, "Please enter a message.").max(2000, "Message must be 2,000 characters or fewer."),
  trap: z.string().max(200).default(""),
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;