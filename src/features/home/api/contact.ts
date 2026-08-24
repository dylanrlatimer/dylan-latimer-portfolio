import { z } from 'zod';
import { apiPost } from '@/lib/api-client';

export type ContactValidationMessages = {
  nameRequired: string;
  emailInvalid: string;
  projectRequired: string;
  timelineRequired: string;
};

export function createContactSchema(messages: ContactValidationMessages) {
  return z.object({
    name: z.string().min(1, messages.nameRequired),
    email: z.email({ error: messages.emailInvalid }),
    company: z.preprocess((val) => val || null, z.string().nullable()),
    project: z.string().min(1, messages.projectRequired),
    timeline: z.string().min(1, messages.timelineRequired),
  });
}

const defaultValidationMessages: ContactValidationMessages = {
  nameRequired: 'Name is required',
  emailInvalid: 'Invalid email address',
  projectRequired: 'Project description is required',
  timelineRequired: 'Timeline is required',
};

export const contactSchema = createContactSchema(defaultValidationMessages);

export type ContactSubmission = z.infer<typeof contactSchema>;

export async function createContactSubmission(body: ContactSubmission): Promise<void> {
  await apiPost('/api/contact', body);
}
