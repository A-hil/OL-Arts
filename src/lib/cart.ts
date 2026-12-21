import { randomUUID } from 'node:crypto'
import { cookies } from 'next/headers'
import { prisma } from './prisma'

export const CART_COOKIE_NAME = 'ol-art-cart'

export async function getCartSession() {
  const cookieStore = await cookies()
  const existingKey = cookieStore.get(CART_COOKIE_NAME)?.value
  const sessionKey = existingKey ?? randomUUID()
  const cart = await prisma.cart.upsert({
    where: { sessionKey },
    create: { sessionKey },
    update: {},
  })

  return { cart, sessionKey, isNew: !existingKey }
}
