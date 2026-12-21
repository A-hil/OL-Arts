import { NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

function parseDimension(value: unknown): number | null | undefined {
  if (value === undefined) return null
  if (value === null) return null
  if (typeof value !== 'number' && typeof value !== 'string') return undefined
  if (typeof value === 'string' && value.trim() === '') return null

  const dimension = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(dimension) && dimension >= 0 ? dimension : undefined
}

function parseMaterials(value: unknown): string[] | undefined {
  if (value === undefined) return []
  if (!Array.isArray(value) || !value.every((material) => typeof material === 'string')) {
    return undefined
  }
  return value.map((material) => material.trim()).filter(Boolean)
}

export async function GET() {
  try {
    const galereia = await prisma.gallery.findMany();
    return NextResponse.json({ galereia });
  } catch (error) {
    console.error('Не удалось загрузить каталог:', error);
    return NextResponse.json(
      { message: 'Не удалось загрузить каталог' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { title, category, price, status, image, year, is_tall } = data;
    if (data.description !== undefined && typeof data.description !== 'string') {
      return NextResponse.json({ message: 'Некорректное описание' }, { status: 400 })
    }
    const width = parseDimension(data.width)
    const height = parseDimension(data.height)
    const materials = parseMaterials(data.materials)
    if (width === undefined || height === undefined || materials === undefined) {
      return NextResponse.json({ message: 'Некорректные размеры или материалы' }, { status: 400 })
    }

    const item = await prisma.gallery.create({
      data: {
        title,
        category,
        description: data.description ?? '',
        price: Number(price),
        status: [status],
        image,
        year: Number(year),
        is_tall: typeof is_tall === 'boolean' ? is_tall : false,
        width,
        height,
        materials,
      },
    });

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error('Не удалось создать работу:', error);
    return NextResponse.json(
      { message: 'Не удалось создать работу' },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const data = await request.json();
    const { id, title, category, price, status, image, year, is_tall } = data;
    if (data.description !== undefined && typeof data.description !== 'string') {
      return NextResponse.json({ message: 'Некорректное описание' }, { status: 400 })
    }
    const width = parseDimension(data.width)
    const height = parseDimension(data.height)
    const materials = parseMaterials(data.materials)
    if (width === undefined || height === undefined || materials === undefined) {
      return NextResponse.json({ message: 'Некорректные размеры или материалы' }, { status: 400 })
    }

    const item = await prisma.gallery.update({
      where: { id },
      data: {
        title,
        category,
        ...(data.description !== undefined ? { description: data.description } : {}),
        price: Number(price),
        status: [status],
        image,
        year: Number(year),
        is_tall: typeof is_tall === 'boolean' ? is_tall : false,
        width,
        height,
        materials,
      },
    });

    return NextResponse.json({ item });
  } catch (error) {
    console.error('Не удалось обновить работу:', error);
    return NextResponse.json(
      { message: 'Не удалось обновить работу' },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  let data: unknown;

  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ message: 'Некорректный JSON' }, { status: 400 });
  }

  if (
    typeof data !== 'object' ||
    data === null ||
    !('id' in data) ||
    typeof data.id !== 'number' ||
    !Number.isInteger(data.id) ||
    data.id <= 0
  ) {
    return NextResponse.json(
      { message: 'Некорректный id работы или сама работа' },
      { status: 400 },
    );
  }

  try {
    await prisma.gallery.deleteMany({ where: { id: data.id } });
    return NextResponse.json({ message: 'Работа удалена' });
  } catch (error) {
    console.error('Ошибка при удалении работы:', error);
    return NextResponse.json(
      { message: 'Не удалось удалить работу' },
      { status: 500 },
    );
  }
}
