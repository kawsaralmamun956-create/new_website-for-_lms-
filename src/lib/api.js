import { NextResponse } from 'next/server';

export function fail(message, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function ok(data, init) {
  return NextResponse.json(data, init);
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function str(v, max = 500) {
  return String(v ?? '').trim().slice(0, max);
}
