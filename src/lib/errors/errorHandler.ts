import { NextRequest, NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { AppError } from './errors';

export function handleApiError(req: NextRequest, error: unknown) {
  const normalizedError = error instanceof Error ? error : new Error('Unknown error');

  console.error(`[SERVER ERROR] ${req.nextUrl.pathname}:`, error);

  if (normalizedError instanceof AppError) {
    return NextResponse.json({ message: normalizedError.message, code: normalizedError.code }, { status: normalizedError.status });
  }

  if (normalizedError instanceof ZodError) {
    return NextResponse.json({ message: normalizedError.issues[0].message, code: 'VALIDATION_ERROR' }, { status: 400 });
  }

  return NextResponse.json({ message: 'An unexpected error occurred', code: 'INTERNAL_SERVER_ERROR' }, { status: 500 });
}
