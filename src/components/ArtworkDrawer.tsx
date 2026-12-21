"use client";

import Image from 'next/image'
import { CalendarDays, Ruler, Tag, X, ChartBar, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import type { GalleryItem , ArtworkDrawerProps } from '../types/gallery'



export default function ArtworkDrawer({ item, open, onClose, onAddToCart }: ArtworkDrawerProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [addError, setAddError] = useState<string | null>(null)

  async function handleAddToCart() {
    if (!item) return
    setIsAdding(true)
    setAddError(null)
    try {
      await onAddToCart(item)
    } catch (error) {
      setAddError(error instanceof Error ? error.message : 'Не удалось добавить работу в корзину')
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div
      className={`fixed inset-0 z-50 transition-colors duration-300 ${
        open ? 'bg-black/30' : 'pointer-events-none bg-transparent'
      }`}
      aria-hidden={!open}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="artwork-drawer-title"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col overflow-hidden bg-white shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#ECEDEF] px-6 py-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#85878B]">
            Детали работы
          </p>
          <button
            type="button"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            aria-label="Закрыть"
            className="rounded-full p-2 text-[#777A7F] transition-colors hover:bg-[#F3F4F5] hover:text-[#242529] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#777A7F]"
          >
            <X size={20} strokeWidth={1.7} />
          </button>
        </div>

        {item && (
          <>
            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
            <div className="relative mb-7 aspect-[4/3] overflow-hidden rounded-2xl bg-[#F1F1F0]">
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  sizes="(max-width: 480px) 100vw, 480px"
                  className="object-cover"
                />
              )}
            </div>

            <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-[#92949A]">
              {item.category}
            </p>
            <h2 id="artwork-drawer-title" className="font-serif text-2xl font-semibold leading-snug text-[#202125]">
              {item.title}
            </h2>
            <p className="mt-4 text-2xl font-medium text-[#25262A]">{item.price}</p>

            {item.description && (
              <p className="mt-5 text-sm leading-6 text-[#777A7F]">{item.description}</p>
            )}

            <div className="mt-8 border-t border-[#ECEDEF]">
              <div className="flex items-center gap-3 border-b border-[#ECEDEF] py-4">
                <Ruler size={18} strokeWidth={1.6} className="shrink-0 text-[#92949A]" />
                <span className="text-sm text-[#777A7F]">Размер</span>
                <span className="ml-auto text-sm font-medium text-[#33353A]">
                  {item.width !== null && item.height !== null ? `${item.width} × ${item.height} см` : '—'}
                </span>
              </div>
              <div className="flex items-center gap-3 border-b border-[#ECEDEF] py-4">
                <CalendarDays size={18} strokeWidth={1.6} className="shrink-0 text-[#92949A]" />
                <span className="text-sm text-[#777A7F]">Год создания</span>
                <span className="ml-auto text-sm font-medium text-[#33353A]">{item.year}</span>
              </div>
              <div className="flex items-center gap-3 py-4">
                <Tag size={18} strokeWidth={1.6} className="shrink-0 text-[#92949A]" />
                <span className="text-sm text-[#777A7F]">Статус</span>
                <span className="ml-auto text-sm font-medium text-[#33353A]">{item.status}</span>
              </div>
              <div className="flex items-center gap-3 py-4">
                <ChartBar size={18} strokeWidth={1.6} className="shrink-0 text-[#92949A]" />
                <span className="text-sm text-[#777A7F]">Категория</span>
                <span className="ml-auto text-sm font-medium text-[#33353A]">{item.category}</span>
              </div>
              {item.materials.length > 0 && (
                <div className="flex items-start gap-3 border-t border-[#ECEDEF] py-4">
                  <span className="shrink-0 text-sm text-[#777A7F]">Материалы</span>
                  <span className="ml-auto text-right text-sm font-medium text-[#33353A]">
                    {item.materials.join(', ')}
                  </span>
                </div>
              )}
            </div>
            </div>
            <div className="border-t border-[#ECEDEF] bg-white p-6 sm:p-8">
              {addError && <p role="alert" className="mb-3 text-sm text-red-700">{addError}</p>}
              <button
                type="button"
                tabIndex={open ? 0 : -1}
                disabled={isAdding}
                onClick={handleAddToCart}
                className="mb-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#C1694F] px-5 py-3 text-sm font-semibold text-[#C1694F] transition-colors hover:bg-[#FBF0EC] disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1694F]"
              >
                {isAdding ? 'Добавляем…' : 'В корзину'}
                <ShoppingCart size={18} strokeWidth={1.8} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
