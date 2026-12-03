import { prisma } from '../../../../../lib/prisma';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {

try {
    const data = await request.json();
    const { name, email, message, theme} = data
    const newItem = await prisma.inboundMessage.create({
        data: {
            name,
            email,
            message,
            theme,
        },
        })

    return NextResponse.json({ item: newItem }, { status: 201 })
} catch (error) {
    console.log("Не удается послать сообщение", error);
    return NextResponse.json({ message: "Не удалось создать сообщение" }, { status: 500 })
}}

export async function GET() {
  try {
    const message = await prisma.inboundMessage.findMany();
    return NextResponse.json({ message });
  } catch (error) {
    console.error('Не удалось загрузить сообщение:', error);
    return NextResponse.json(
      { message: 'Не удалось загрузить сообщение' },
      { status: 500 },
    );
  }
}