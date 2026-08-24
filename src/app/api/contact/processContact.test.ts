import { describe, it, expect, vi } from 'vitest';
import { ZodError } from 'zod';
import { processContact } from './processContact';
import type { ContactDeps } from './processContact';
import { AppError, RateLimitError } from '@/lib/errors/errors';

const validBody = {
  name: 'John Doe',
  email: 'john@example.com',
  company: null,
  project: 'A cool app',
  timeline: 'asap',
};

function makeDeps(overrides?: Partial<ContactDeps>): ContactDeps {
  return {
    getIp: () => '1.2.3.4',
    checkRateLimit: vi.fn().mockResolvedValue({ success: true }),
    saveSubmission: vi.fn().mockResolvedValue({ error: null }),
    sendEmail: vi.fn().mockResolvedValue(undefined),
    env: { key: 'test-key', from: 'from@example.com', to: 'to@example.com' },
    ...overrides,
  } as ContactDeps;
}

describe('processContact', () => {
  it('resolves on a valid submission', async () => {
    await expect(processContact(validBody, makeDeps())).resolves.toBeUndefined();
  });

  it('throws AppError when env is misconfigured', async () => {
    const deps = makeDeps({ env: { key: undefined, from: 'f@f.com', to: 't@t.com' } });
    await expect(processContact(validBody, deps)).rejects.toThrow(AppError);
  });

  it('throws RateLimitError when rate limit is exceeded', async () => {
    const deps = makeDeps({ checkRateLimit: vi.fn().mockResolvedValue({ success: false }) });
    await expect(processContact(validBody, deps)).rejects.toThrow(RateLimitError);
  });

  it('throws AppError when the DB insert fails', async () => {
    const deps = makeDeps({ saveSubmission: vi.fn().mockResolvedValue({ error: new Error('DB exploded') }) });
    await expect(processContact(validBody, deps)).rejects.toThrow(AppError);
  });

  it('calls sendEmail on a valid submission', async () => {
    const sendEmail = vi.fn().mockResolvedValue(undefined);
    await processContact(validBody, makeDeps({ sendEmail }));
    expect(sendEmail).toHaveBeenCalledOnce();
    expect(sendEmail).toHaveBeenCalledWith(expect.objectContaining({ email: validBody.email }));
  });
});
