import { describe, it, expect, vi, afterEach } from 'vitest';
import { contactSchema, createContactSubmission } from './contact';

const validBody = {
  name: 'John Doe',
  email: 'john@example.com',
  company: null,
  project: 'A cool app',
  timeline: 'asap',
};

describe('contactSchema', () => {
  it('accepts a valid payload', () => {
    expect(() => contactSchema.parse(validBody)).not.toThrow();
  });

  it('coerces empty company string to null', () => {
    const result = contactSchema.parse({ ...validBody, company: '' });
    expect(result.company).toBeNull();
  });

  it('preserves a provided company name', () => {
    const result = contactSchema.parse({ ...validBody, company: 'Latimer Inc.' });
    expect(result.company).toBe('Latimer Inc.');
  });
});

describe('createContactSubmission', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('resolves when the server returns ok', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => null }));
    await expect(createContactSubmission(validBody)).resolves.toBeUndefined();
  });

  it('throws with the server error message on failure', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ message: 'Too many requests.' }),
      }),
    );
    await expect(createContactSubmission(validBody)).rejects.toThrow('Too many requests.');
  });
});
