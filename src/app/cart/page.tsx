'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import Footer from '../../components/Footer'
import Header from '../../components/Header'
import { useCart } from '../../hooks/useCart'

export default function CartPage() {
  const [removeError, setRemoveError] = useState<string | null>(null)
  const [removingId, setRemovingId] = useState<number | null>(null)
  const { items, isLoading, error, removeFromCart } = useCart()

  async function removeItem(itemId: number) {
    setRemoveError(null)
    setRemovingId(itemId)
    try {
      await removeFromCart(itemId)
    } catch (removeError) {
      setRemoveError(removeError instanceof Error ? removeError.message : 'Не удалось удалить товар')
    } finally {
      setRemovingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header />
      <main className="mx-auto min-h-[70vh] max-w-6xl px-6 pb-20 pt-32">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#C1694F]">Ваш выбор</p>
        <h1 className="mb-8 font-serif text-4xl font-bold text-[#1C1B1F] md:text-5xl">Корзина</h1>

        {(error || removeError) && (
          <p role="alert" className="mb-5 text-sm text-red-700">{removeError ?? error}</p>
        )}
        {isLoading ? (
          <p className="text-sm text-[#79747E]">Загружаем корзину…</p>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-[#E8E0E6] bg-white px-6 py-12 text-center">
            <p className="font-serif text-2xl font-semibold text-[#1C1B1F]">Пока здесь пусто</p>
            <p className="mt-2 text-sm text-[#79747E]">Добавьте понравившиеся работы из галереи.</p>
            <Link
              href="/#work"
              className="mt-6 inline-flex rounded-full bg-[#C1694F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9E4A34]"
            >
              Перейти в галерею
            </Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {items.map(({ id, artwork }) => (
              <li
                key={id}
                className="flex flex-col gap-5 rounded-2xl border border-[#E8E0E6] bg-white p-4 sm:flex-row sm:p-5"
              >
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-[#E8D5CC] sm:aspect-square sm:w-44">
                  {artwork.image && (
                    <Image
                      src={artwork.image}
                      alt={artwork.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, 176px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-xs font-medium uppercase tracking-wide text-[#79747E]">
                    {artwork.category} · {artwork.year}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1B1F]">{artwork.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-[#79747E]">{artwork.description}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
                    <div>
                      <dt className="text-[#79747E]">Статус</dt>
                      <dd className="font-medium text-[#49454F]">{artwork.status?.[0] ?? 'Не указан'}</dd>
                    </div>
                    <div>
                      <dt className="text-[#79747E]">Материалы</dt>
                      <dd className="font-medium text-[#49454F]">
                        {artwork.materials?.length ? artwork.materials.join(', ') : 'Не указаны'}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-5">
                    <p className="font-serif text-xl font-bold text-[#C1694F]">{artwork.price} руб.</p>
                    <button
                      type="button"
                      onClick={() => removeItem(id)}
                      disabled={removingId === id}
                      aria-label={`Удалить ${artwork.title} из корзины`}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[#79747E] transition-colors hover:bg-[#FBF0EC] hover:text-[#9E4A34] disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1694F]"
                    >
                      <Trash2 size={17} />
                      Удалить
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </div>
  )
}
