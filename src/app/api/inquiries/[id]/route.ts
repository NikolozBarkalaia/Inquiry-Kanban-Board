import { NextResponse } from 'next/server';
import { mockInquiries } from '@/mock/inquiries';
import { InquiryPhase } from '@/types/inquiry';
import { delay } from '@/lib/delay';

interface Body {
  phase: InquiryPhase;
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  await delay(500); // simulate network delay

  const { phase } = (await req.json()) as Body;

  const inquiry = mockInquiries.find((i) => i.id === params.id);

  if (!inquiry) {
    return NextResponse.json(
      { message: 'Inquiry not found' },
      { status: 404 }
    );
  }

  inquiry.phase = phase;
  inquiry.updatedAt = new Date().toISOString();

  return NextResponse.json(inquiry);
}
