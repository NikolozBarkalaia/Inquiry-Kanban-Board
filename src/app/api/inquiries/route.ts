import { NextResponse } from 'next/server';
import { mockInquiries } from '@/mock/inquiries';
import { delay } from '../../../lib/delay';

export async function GET(req: Request) {
  await delay(500); // simulate network delay

  const { searchParams } = new URL(req.url);

  const client = searchParams.get('client');
  const minValue = searchParams.get('minValue');
  const dateFrom = searchParams.get('dateFrom');
  const dateTo = searchParams.get('dateTo');

  let data = [...mockInquiries];

  if (client) {
    data = data.filter((i) =>
      i.clientName.toLowerCase().includes(client.toLowerCase())
    );
  }

  if (minValue) {
    data = data.filter((i) => i.potentialValue >= Number(minValue));
  }

  if (dateFrom) {
    data = data.filter((i) => new Date(i.eventDate) >= new Date(dateFrom));
  }

  if (dateTo) {
    data = data.filter((i) => new Date(i.eventDate) <= new Date(dateTo));
  }

  return NextResponse.json(data);
}
