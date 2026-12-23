import { NextResponse } from 'next/server';
export function ok() { return NextResponse.json({ ok: true }); }
export function json(data: any, init?: ResponseInit) { return NextResponse.json(data, init); }
export function badRequest(b: any = { error: { status: 400, message: 'Bad request' } }) { return NextResponse.json(b, { status: 400 }); }
export function unauthorized(b: any = { error: { status: 401, message: 'Unauthorized' } }) { return NextResponse.json(b, { status: 401 }); }
export function forbidden(b: any = { error: { status: 403, message: 'Forbidden' } }) { return NextResponse.json(b, { status: 403 }); }
export function notFound(b: any = { error: { status: 404, message: 'Not found' } }) { return NextResponse.json(b, { status: 404 }); }
export function serverError(b: any = { error: { status: 500, message: 'Server error' } }) { return NextResponse.json(b, { status: 500 }); }
