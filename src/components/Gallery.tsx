"use client";

import { useState } from 'react'
import Image from 'next/image';
import { CATEGORIES } from '../data/artwork-content'
import { useGallery } from '../hooks/useGallery'
import type { GalleryItem } from '../types/gallery'
import ArtworkDrawer from './ArtworkDrawer'
import StatusPill from './StatusPill'

type GalleryProps = {
  onOrderArtwork: (item: GalleryItem) => void
}

export default function Gallery({ onOrderArtwork }: GalleryProps) {
  const { items, activeFilter, setActiveFilter, loadError } = useGallery()
  const [isExpanded, setIsExpanded] = useState(false)
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const filterCategories = ['Все', ...new Set([...CATEGORIES, ...items.map((item) => item.category)])]
  const filtered = activeFilter === 'Все'
    ? items
    : items.filter((g) => g.category === activeFilter)
  const hasMoreItems = filtered.length > 8

  return (
    <section id="work" className="py-24 px-6 bg-[#F8F9FA]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[#C1694F] text-xs font-semibold tracking-widest uppercase mb-3">Портфолио</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#1C1B1F]">Избранные работы</h2>
          </div>

          {/* Pill filters */}
          <div className="flex flex-wrap gap-2">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveFilter(cat)
                  setIsExpanded(false)
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === cat
                    ? 'bg-[#C1694F] text-white shadow-md'
                    : 'bg-white text-[#49454F] border border-[#E8E0E6] hover:border-[#C1694F] hover:text-[#C1694F]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          id="gallery-items"
          className={`relative -mx-3 overflow-hidden sm:-mx-6 lg:-mx-8 ${
            isExpanded ? '' : 'max-h-[800px]'
          }`}
        >
          <div className="columns-1 sm:columns-2 lg:columns-4 gap-5">
            {loadError && <p role="alert" className="mb-5 text-sm text-red-700">{loadError}</p>}
            {filtered.map((item) => (
              <button
                type="button"
                key={item.id}
                id={`artwork-${item.id}`}
                onClick={() => {
                  setSelectedItem(item)
                  setIsDrawerOpen(true)
                }}
                aria-label={`Подробнее о работе: ${item.title}`}
                className="mb-5 block w-full break-inside-avoid rounded-[16px] border border-[#E8E0E6] bg-white text-left transition-[border-color] duration-300 hover:border-[#D9B3A7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C1694F] group"
              >
                <div className={`relative overflow-hidden rounded-t-[15px] bg-[#E8D5CC] ${item.is_tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="font-semibold text-[#1C1B1F] text-sm">
                        <span className="inline-block origin-left transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                          {item.title}
                        </span>
                      </p>
                      <p className="text-[#79747E] text-[11px] mt-0.5">{item.category} · {item.year}</p>
                    </div>
                    <StatusPill status={item.status} />
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <p className="font-serif font-bold text-[#C1694F] text-base">{item.price}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          {!isExpanded && hasMoreItems && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background: 'linear-gradient(to bottom, transparent 50%, #F8F9FA 95%)',
              }}
            />
          )}
          {hasMoreItems && !isExpanded && (
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="gallery-items"
              onClick={() => setIsExpanded(true)}
              className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full bg-white px-5 py-3 text-xl font-medium text-black shadow-md transition-transform duration-300 ease-out hover:scale-[1.04] focus-visible:scale-[1.04]"
            >
              Узнать больше
            </button>
          )}
        </div>
        {hasMoreItems && isExpanded && (
          <div className="flex w-full justify-center pt-6">
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="gallery-items"
              onClick={() => setIsExpanded(false)}
              className="rounded-full px-5 py-3 text-xl font-medium text-black transition-transform duration-300 ease-out hover:scale-[1.04] focus-visible:scale-[1.04]"
            >
              Свернуть
            </button>
          </div>
        )}
      </div>
      <ArtworkDrawer
        item={selectedItem}
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onOrder={(item) => {
          onOrderArtwork(item)
          setIsDrawerOpen(false)
        }}
      />
    </section>
  )
}