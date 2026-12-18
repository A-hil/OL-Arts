import { prisma } from '../../../../../lib/prisma';
import { NextResponse } from 'next/server';
import { auth } from '../../../../../configs/auth';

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
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ message: 'Требуется авторизация' }, { status: 401 });
  }
  if (session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Недостаточно прав' }, { status: 403 });
  }

  try {
    const messages = await prisma.inboundMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ messages });
  } catch (error) {
    console.error('Не удалось загрузить сообщение:', error);
    return NextResponse.json(
      { message: 'Не удалось загрузить сообщение' },
      { status: 500 },
    );
  }
}