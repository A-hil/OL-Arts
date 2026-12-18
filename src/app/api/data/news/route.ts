import { NextResponse } from 'next/server'
import { auth } from '../../../../configs/auth'
import { prisma } from '../../../../lib/prisma'
import type { NewsFormValues } from '../../../../types/news'

type EventData = Omit<NewsFormValues, 'place'> & {
  place: string | null
  mainImage: number | null
}

function parseEventData(value: unknown): EventData | null {
  if (typeof value !== 'object' || value === null) return null

  const data = value as Record<string, unknown>
  const title = data.title
  const images = data.image
  const date = data.date
  const place = data.place
  const category = data.category
  const description = data.description
  const archived = data.archived

  if (
    typeof title !== 'string' || !title.trim() ||
    typeof date !== 'string' || !date.trim() ||
    typeof category !== 'string' || !category.trim() ||
    typeof description !== 'string' || !description.trim() ||
    !Array.isArray(images) ||
    !images.every((image): image is string => typeof image === 'string') ||
    (place !== undefined && place !== null && typeof place !== 'string') ||
    (archived !== undefined && typeof archived !== 'boolean')
  ) {
    return null
  }

  const imageUrls = images.map((image) => image.trim()).filter(Boolean)
  for (const imageUrl of imageUrls) {
    try {
      const url = new URL(imageUrl)
      if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    } catch {
      return null
    }
  }

  return {
    title: title.trim(),
    image: imageUrls,
    mainImage: imageUrls.length > 0 ? 0 : null,
    date: date.trim(),
    place: typeof place === 'string' ? place.trim() || null : null,
    category: category.trim(),
    description: description.trim(),
    archived: archived === true,
  }
}

async function adminErrorResponse() {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ message: 'Необходима авторизация' }, { status: 401 })
  }
  if (session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Недостаточно прав' }, { status: 403 })
  }
  return null
}

export async function GET() {
  try {
    const events = await prisma.events.findMany({ orderBy: { id: 'desc' } })
    return NextResponse.json({ events })
  } catch (error) {
    console.error('Не удалось загрузить новости:', error)
    return NextResponse.json(
      { message: 'Не удалось загрузить новости' },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  const authError = await adminErrorResponse()
  if (authError) return authError

  let value: unknown
  try {
    value = await request.json()
  } catch {
    return NextResponse.json({ message: 'Некорректный JSON' }, { status: 400 })
  }

  const data = parseEventData(value)
  if (!data) {
    return NextResponse.json(
      { message: 'Проверьте заголовок, изображение, дату, категорию и описание' },
      { status: 400 },
    )
  }

  try {
    const event = await prisma.events.create({ data })
    return NextResponse.json({ event }, { status: 201 })
  } catch (error) {
    console.error('Ошибка при создании новости:', error)
    return NextResponse.json(
      { message: 'Не удалось создать новость' },
      { status: 500 },
    )
  }
}

export async function PUT(request: Request) {
  const authError = await adminErrorResponse()
  if (authError) return authError

  let value: unknown
  try {
    value = await request.json()
  } catch {
    return NextResponse.json({ message: 'Некорректный JSON' }, { status: 400 })
  }

  if (typeof value !== 'object' || value === null || !('id' in value)) {
    return NextResponse.json({ message: 'Некорректный id новости' }, { status: 400 })
  }

  const id = value.id
  if (typeof id !== 'number' || !Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ message: 'Некорректный id новости' }, { status: 400 })
  }

  const data = parseEventData(value)
  if (!data) {
    return NextResponse.json(
      { message: 'Проверьте заголовок, изображение, дату, категорию и описание' },
      { status: 400 },
    )
  }

  try {
    const event = await prisma.events.update({ where: { id }, data })
    return NextResponse.json({ event })
  } catch (error) {
    console.error('Ошибка при обновлении новости:', error)
    return NextResponse.json(
      { message: 'Не удалось обновить новость' },
      { status: 500 },
    )
  }
}

export async function DELETE(request: Request) {
  const authError = await adminErrorResponse()
  if (authError) return authError

  let value: unknown
  try {
    value = await request.json()
  } catch {
    return NextResponse.json({ message: 'Некорректный JSON' }, { status: 400 })
  }

  if (
    typeof value !== 'object' ||
    value === null ||
    !('id' in value) ||
    typeof value.id !== 'number' ||
    !Number.isInteger(value.id) ||
    value.id <= 0
  ) {
    return NextResponse.json({ message: 'Некорректный id новости' }, { status: 400 })
  }

  try {
    const result = await prisma.events.deleteMany({ where: { id: value.id } })
    if (result.count === 0) {
      return NextResponse.json({ message: 'Новость не найдена' }, { status: 404 })
    }
    return NextResponse.json({ message: 'Новость удалена' })
  } catch (error) {
    console.error('Ошибка при удалении новости:', error)
    return NextResponse.json(
      { message: 'Не удалось удалить новость' },
      { status: 500 },
    )
  }
}
