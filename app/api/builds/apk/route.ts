import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest){
  // Demo stub: accept and return ok
  const body = await req.json().catch(()=>({}));
  return NextResponse.json({ ok: true, received: body });
}
