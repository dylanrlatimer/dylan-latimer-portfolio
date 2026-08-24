import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { headers } from 'next/headers';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { contactRatelimit } from '@/lib/ratelimit';
import { handleApiError } from '@/lib/errors/errorHandler';
import { processContact } from './processContact';

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    await processContact(await req.json(), {
      getIp: async () => (await headers()).get('x-forwarded-for')?.split(',')[0].trim() ?? 'anonymous',
      checkRateLimit: (ip) => contactRatelimit.limit(ip),
      saveSubmission: async (data) => {
        const supabase = await createSupabaseServerClient();
        return supabase.from('contact_submissions').insert(data);
      },

      // Send email to myself so I don't have to manually check db for contact submissions
      sendEmail: async (data) => {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const { error } = await resend.emails.send({
          from: process.env.CONTACT_FROM_EMAIL!,
          to: [process.env.CONTACT_TO_EMAIL!],
          subject: `Contact: ${data.name}`,
          text: [
            `Name: ${data.name}`,
            `Email: ${data.email}`,
            data.company ? `Company: ${data.company}` : '',
            `Project: ${data.project}`,
            `Timeline: ${data.timeline}`,
          ]
            .filter(Boolean)
            .join('\n'),
          replyTo: data.email,
        });

        // Users should not be aware that my personal email notif system failed
        if (error) console.error('Failed to send email:', error);
      },
      env: {
        key: process.env.RESEND_API_KEY,
        from: process.env.CONTACT_FROM_EMAIL,
        to: process.env.CONTACT_TO_EMAIL,
      },
    });
    return NextResponse.json(null, { status: 200 });
  } catch (error) {
    return handleApiError(req, error);
  }
}
