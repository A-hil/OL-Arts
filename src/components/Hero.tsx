"use client";

import { useEffect, useState } from 'react'
import Image from 'next/image';
import StatusPill from './StatusPill';
import { useGallery } from '../hooks/useGallery'



export default function Hero() {
    const { items, loadError } = useGallery()
    const featuredItems = [...items].sort((first, second) => second.id - first.id).slice(0, 5)
    const [featuredIndex, setFeaturedIndex] = useState(0)
    const [isFeaturedVisible, setIsFeaturedVisible] = useState(true)
    const featuredItem = featuredItems[featuredIndex] ?? featuredItems[0]

    useEffect(() => {
      if (featuredItems.length < 2) return

      let transitionTimeout: number | undefined
      const interval = window.setInterval(() => {
        setIsFeaturedVisible(false)
        transitionTimeout = window.setTimeout(() => {
          setFeaturedIndex((current) => (current + 1) % featuredItems.length)
          setIsFeaturedVisible(true)
        }, 500)
      }, 10000)

      return () => {
        window.clearInterval(interval)
        if (transitionTimeout !== undefined) window.clearTimeout(transitionTimeout)
      }
    }, [featuredItems.length])

  return (
    <section className="min-h-screen bg-[#F8F9FA] pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 items-center min-h-[80vh]">

          {/* Left: Text */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FBF0EC] rounded-full">
              <span className="w-2 h-2 bg-[#C1694F] rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-[#C1694F] tracking-wide uppercase">
                АРТ-МАСТЕРСКАЯ • OL-ART
              </span>
            </div>

            <h1 className="font-serif text-[clamp(3rem,8vw,5.5rem)] font-bold text-[#1C1B1F] leading-[1.05] tracking-tight">
              Искусство, которое<br />
              <span className="italic text-[#C1694F]">можно носить</span>
            </h1>

            <p className="text-[#49454F] text-lg leading-relaxed max-w-[520px]">
              Авторская одежда с ручной росписью, интерьерные арт-объекты и творческие мастер-классы. Мы переносим живую фактуру холста в повседневный гардероб и пространство вокруг вас.
            </p>

            <div className="flex flex-wrap gap-8 pt-2">
              <div>
                <div className="font-serif text-3xl font-bold text-[#1C1B1F]">10+</div>
                <div className="text-xs font-medium text-[#79747E] mt-0.5 uppercase tracking-wider">ЛЕТ В ИСКУССТВЕ</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-[#1C1B1F]">340+</div>
                <div className="text-xs font-medium text-[#79747E] mt-0.5 uppercase tracking-wider">АВТОРСКИХ РАБОТ</div>
              </div>
              <div>
                <div className="font-serif text-3xl font-bold text-[#1C1B1F]">45+</div>
                <div className="text-xs font-medium text-[#79747E] mt-0.5 uppercase tracking-wider">МАСТЕР-КЛАССОВ</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#work"
                className="px-6 py-3.5 bg-[#1C1B1F] text-white text-sm font-semibold rounded-full hover:bg-[#C1694F] transition-colors"
              >
                Смотреть коллекцию
              </a>
              <a
                href="#timeline"
                className="px-6 py-3.5 border border-[#E8E0E6] text-[#49454F] text-sm font-semibold rounded-full hover:border-[#C1694F] hover:text-[#C1694F] transition-colors bg-white"
              >
                О мастерской
              </a>
            </div>
          </div>

          {/* Right: Featured artwork card */}
          <div className="relative">
            {loadError && <p role="alert" className="text-sm text-red-700">{loadError}</p>}
            {featuredItem && (
              <div
                className={`transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${
                  isFeaturedVisible ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div className="overflow-hidden rounded-[24px] border border-[#E8E0E6] bg-white shadow-xl shadow-black/8">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#E8D5CC]">
                    <Image
                      src={featuredItem.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 420px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="font-serif text-xl font-bold text-white">{featuredItem.title}</p>
                          <p className="mt-1 text-sm text-white/85">{featuredItem.description}</p>
                        </div>
                        <StatusPill status="В наличии" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-xs text-[#79747E]">{featuredItem.category}</p>
                      <p className="mt-0.5 text-sm font-bold text-[#1C1B1F]">{featuredItem.year}</p>
                    </div>
                    <p className="font-serif text-xl font-bold text-[#C1694F]">{featuredItem.price}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Decorative element */}
            <div className="absolute -top-6 -right-6 -z-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,_#C1694F,_transparent)] opacity-15" />
            <div className="absolute -bottom-4 -left-4 -z-10 h-24 w-24 rounded-full bg-[radial-gradient(circle,_#9E4A34,_transparent)] opacity-10" />
          </div>
        </div>
      </div>
    </section>
  )
}