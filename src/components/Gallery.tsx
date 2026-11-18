"use client";

import Image from 'next/image';
import { CATEGORIES } from '../data/artwork-content'
import { useGallery } from '../hooks/useGallery'
import StatusPill from './StatusPill'

export default function Gallery() {
  const { items, activeFilter, setActiveFilter, loadError } = useGallery()
  const filterCategories = ['Все', ...new Set([...CATEGORIES, ...items.map((item) => item.category)])]
  const filtered = activeFilter === 'Все'
    ? items
    : items.filter((g) => g.category === activeFilter)
  const visibleItems = filtered.slice(0, 10)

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
                onClick={() => setActiveFilter(cat)}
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

        {/* Masonry grid */}
        <div className="relative -mx-3 overflow-visible sm:-mx-6 lg:-mx-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {loadError && <p role="alert" className="text-sm text-red-700">{loadError}</p>}
            {visibleItems.map((item) => (
              <div
                key={item.id}
                className="break-inside-avoid bg-white rounded-[16px] overflow-hidden border border-[#E8E0E6] transition-[border-color] duration-300 hover:border-[#D9B3A7] group"
              >
                <div className={`relative overflow-hidden bg-[#E8D5CC] ${item.is_tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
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
              </div>
            ))}
          </div>
          {visibleItems.length > 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-64 backdrop-blur-[1px]"
              style={{
                background: 'linear-gradient(to top, #F8F9FA 0%, rgba(248, 249, 250, 0.96) 15%, rgba(248, 249, 250, 0.82) 35%, rgba(248, 249, 250, 0.58) 55%, rgba(248, 249, 250, 0.3) 78%, transparent 100%)',
              }}
            />
          )}
        </div>
        <div className="flex h-20 w-full items-center justify-center">
          <button
            type="button"
            className="rounded-full px-5 py-3 text-xl font-medium text-black transition-transform duration-300 ease-out hover:scale-[1.04] focus-visible:scale-[1.04]"
          >
            Узнать больше
          </button>
        </div>
      </div>

    </section>
  )
}