import { NextResponse } from 'next/server'
import { CART_COOKIE_NAME, getCartSession } from '../../../../lib/cart'
import { prisma } from '../../../../lib/prisma'

function setCartCookie(response: NextResponse, sessionKey: string, isNew: boolean) {
  if (isNew) {
    response.cookies.set(CART_COOKIE_NAME, sessionKey, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
    })
  }
  return response
}

export async function GET() {
  try {
    const { cart, sessionKey, isNew } = await getCartSession()
    const items = await prisma.cartItem.findMany({
      where: { cartId: cart.id },
      include: { artwork: true },
      orderBy: { createdAt: 'desc' },
    })

    return setCartCookie(NextResponse.json({ items }), sessionKey, isNew)
  } catch (error) {
    console.error('Не удалось загрузить корзину:', error)
    return NextResponse.json({ message: 'Не удалось загрузить корзину' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  let data: unknown
  try {
    data = await request.json()
  } catch {
    return NextResponse.json({ message: 'Некорректный JSON' }, { status: 400 })
  }

  if (
    typeof data !== 'object' ||
    data === null ||
    !('galleryId' in data) ||
    typeof data.galleryId !== 'number' ||
    !Number.isInteger(data.galleryId) ||
    data.galleryId <= 0
  ) {
    return NextResponse.json({ message: 'Некорректный id работы' }, { status: 400 })
  }

  try {
    const { cart, sessionKey, isNew } = await getCartSession()
    const artwork = await prisma.gallery.findUnique({ where: { id: data.galleryId } })
    if (!artwork) {
      return NextResponse.json({ message: 'Работа не найдена' }, { status: 404 })
    }

    const item = await prisma.cartItem.upsert({
      where: { cartId_galleryId: { cartId: cart.id, galleryId: artwork.id } },
      create: { cartId: cart.id, galleryId: artwork.id },
      update: {},
      include: { artwork: true },
    })
    const response = setCartCookie(
      NextResponse.json({ item }, { status: 201 }),
      sessionKey,
      isNew,
    )
    return response
  } catch (error) {
    console.error('Не удалось добавить работу в корзину:', error)
    return NextResponse.json({ message: 'Не удалось добавить работу в корзину' }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  let data: unknown
  try {
    data = await request.json()
  } catch {
    return NextResponse.json({ message: 'Некорректный JSON' }, { status: 400 })
  }

  if (
    typeof data !== 'object' ||
    data === null ||
    !('itemId' in data) ||
    typeof data.itemId !== 'number' ||
    !Number.isInteger(data.itemId) ||
    data.itemId <= 0
  ) {
    return NextResponse.json({ message: 'Некорректный id товара в корзине' }, { status: 400 })
  }

  try {
    const { cart } = await getCartSession()
    const result = await prisma.cartItem.deleteMany({
      where: { id: data.itemId, cartId: cart.id },
    })
    if (result.count === 0) {
      return NextResponse.json({ message: 'Товар в корзине не найден' }, { status: 404 })
    }
    return NextResponse.json({ message: 'Товар удалён из корзины' })
  } catch (error) {
    console.error('Не удалось удалить товар из корзины:', error)
    return NextResponse.json({ message: 'Не удалось удалить товар из корзины' }, { status: 500 })
  }
}
