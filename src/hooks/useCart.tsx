'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'

export type CartArtwork = {
  id: number
  title: string
  category: string
  description: string
  price: number
  status: string[]
  image: string
  year: number
  materials: string[]
}

export type CartItem = {
  id: number
  artwork: CartArtwork
}

type CartContextValue = {
  count: number
  items: CartItem[]
  isLoading: boolean
  error: string | null
  addToCart: (galleryId: number) => Promise<void>
  removeFromCart: (itemId: number) => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const count = items.length

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    async function loadCart() {
      try {
        const response = await fetch('/api/data/cart', { signal: controller.signal })
        const result: { items?: CartItem[]; message?: string } = await response.json()
        if (!response.ok) throw new Error(result.message ?? 'Не удалось загрузить корзину')
        if (active) setItems(result.items ?? [])
      } catch (loadError) {
        if (controller.signal.aborted) return
        const message = loadError instanceof Error ? loadError.message : 'Не удалось загрузить корзину'
        if (active) setError(message)
        console.error('Не удалось загрузить корзину:', loadError)
      } finally {
        if (active) setIsLoading(false)
      }
    }

    loadCart()
    return () => {
      active = false
      controller.abort()
    }
  }, [])

  const addToCart = useCallback(async (galleryId: number) => {
    const response = await fetch('/api/data/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ galleryId }),
    })
    const result: { item?: CartItem; message?: string } = await response.json()
    if (!response.ok || !result.item) {
      throw new Error(result.message ?? 'Не удалось добавить товар в корзину')
    }
    const addedItem = result.item
    setItems((currentItems) => [
      addedItem,
      ...currentItems.filter((item) => item.id !== addedItem.id),
    ])
    setError(null)
  }, [])

  const removeFromCart = useCallback(async (itemId: number) => {
    const response = await fetch('/api/data/cart', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId }),
    })
    const result: { message?: string } = await response.json()
    if (!response.ok) throw new Error(result.message ?? 'Не удалось удалить товар')
    setItems((currentItems) => currentItems.filter((item) => item.id !== itemId))
  }, [])

  return (
    <CartContext.Provider value={{ count, items, isLoading, error, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart должен использоваться внутри CartProvider')
  return context
}
