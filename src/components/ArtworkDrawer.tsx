"use client";

import Image from 'next/image'
import { CalendarDays, Ruler, Tag, X, ChartBar, ShoppingCart } from 'lucide-react'
import type { GalleryItem } from '../types/gallery'

type ArtworkDrawerProps = {
  item: GalleryItem | null
  open: boolean
  onClose: () => void
  onOrder: (item: GalleryItem) => void
  category?: GalleryItem['category']
}

export default function ArtworkDrawer({ item, open, onClose, onOrder }: ArtworkDrawerProps) {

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
                <span className="ml-auto text-sm font-medium text-[#33353A]">-</span>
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
            </div>
            </div>
            <div className="border-t border-[#ECEDEF] bg-white p-6 sm:p-8">
              <button
                type="button"
                tabIndex={open ? 0 : -1}
                onClick={() => onOrder(item)}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C1694F] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#C1694F]/20 transition-colors hover:bg-[#9E4A34] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1694F]"
              >
                Заказать работу
                <ShoppingCart size={18} strokeWidth={1.8} />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
