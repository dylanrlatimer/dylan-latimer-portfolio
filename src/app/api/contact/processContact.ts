import { contactSchema, type ContactSubmission } from '@/features/home/api/contact';
import { AppError, RateLimitError } from '@/lib/errors/errors';

export type ContactDeps = {
  getIp: () => Promise<string> | string;
  checkRateLimit: (ip: string) => Promise<{ success: boolean }>;
  saveSubmission: (data: ContactSubmission) => Promise<{ error: unknown }>;
  sendEmail: (data: ContactSubmission) => Promise<void>;
  env: { key: string | undefined; from: string | undefined; to: string | undefined };
};

export async function processContact(body: unknown, deps: ContactDeps): Promise<void> {
  const { getIp, checkRateLimit, saveSubmission, sendEmail, env } = deps;

  if (!env.key || !env.from || !env.to) throw new AppError('Server misconfigured', 500);

  const { success } = await checkRateLimit(await getIp());
  if (!success) throw new RateLimitError();

  const submission = contactSchema.parse(body);

  const { error: dbError } = await saveSubmission(submission);
  if (dbError) throw new AppError('Failed to save submission', 500);

  await sendEmail(submission);
}
