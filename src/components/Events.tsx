'use client'

import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { useEffect, useRef, type RefObject } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import LoadingSpinner from './LoadingSpinner'
import { useNews } from '../hooks/useNews'
import type { EventsItem } from '../types/news'

function getCarouselSlides(container: HTMLDivElement) {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-carousel-slide]'))
}

function getCenteredSlideIndex(container: HTMLDivElement, slides: HTMLElement[]) {
  const containerCenter = container.getBoundingClientRect().left + container.clientWidth / 2

  return slides.reduce((closestIndex, slide, index) => {
    const slideCenter = slide.getBoundingClientRect().left + slide.getBoundingClientRect().width / 2
    const closestCenter =
      slides[closestIndex].getBoundingClientRect().left +
      slides[closestIndex].getBoundingClientRect().width / 2

    return Math.abs(slideCenter - containerCenter) < Math.abs(closestCenter - containerCenter)
      ? index
      : closestIndex
  }, 0)
}

function scrollToSlide(container: HTMLDivElement, slide: HTMLElement) {
  const containerRect = container.getBoundingClientRect()
  const slideRect = slide.getBoundingClientRect()
  const left =
    container.scrollLeft +
    slideRect.left -
    containerRect.left +
    slideRect.width / 2 -
    container.clientWidth / 2

  container.scrollTo({ left, behavior: 'smooth' })
}

function getMainImage(event: EventsItem) {
  return event.image[event.mainImage ?? 0] ?? event.image[0]
}

function EventSlide({
  event,
  carouselRef,
}: {
  event: EventsItem
  carouselRef: RefObject<HTMLDivElement | null>
}) {
  const cardRef = useRef<HTMLElement>(null)
  const { scrollXProgress } = useScroll({
    container: carouselRef,
    target: cardRef,
    offset: ['start end', 'center center', 'end start'],
  })
  const scale = useTransform(scrollXProgress, [0, 0.5, 1], [0.92, 1, 0.92])
  const opacity = useTransform(scrollXProgress, [0, 0.5, 1], [0.78, 1, 0.78])
  const image = getMainImage(event)
  const place = event.place?.trim()

  return (
    <motion.article
      ref={cardRef}
      style={{ scale, opacity }}
      data-carousel-slide
      className="w-[min(80vw,760px)] shrink-0 snap-center snap-always"
    >
      <Link
        href={`/events#event-${event.id}`}
        aria-label={`Открыть событие: ${event.title ?? 'Без названия'}`}
        className="block overflow-hidden rounded-[24px] border border-[#E8E0E6] bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1694F]"
        onClick={(clickEvent) => {
          const container = carouselRef.current
          const clickedSlide = cardRef.current
          if (!container || !clickedSlide) return

          const slides = getCarouselSlides(container)
          const centeredIndex = getCenteredSlideIndex(container, slides)
          if (slides[centeredIndex] !== clickedSlide) {
            clickEvent.preventDefault()
            scrollToSlide(container, clickedSlide)
          }
        }}
      >
        <div className="relative aspect-[16/9] bg-[#F0ECEA]">
          {image ? (
            <img
              src={image}
              alt={event.title ?? 'Изображение события'}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-[#79747E]">
              Нет изображения
            </div>
          )}
        </div>

        <div className="p-6 md:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#79747E]">
            {event.category && (
              <span className="font-semibold uppercase tracking-wide text-[#C1694F]">
                {event.category}
              </span>
            )}
            {event.date && <span>{event.date}</span>}
            {place && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden="true" size={14} strokeWidth={1.7} />
                {place}
              </span>
            )}
          </div>
          <h3 className="font-serif text-2xl font-bold leading-tight text-[#1C1B1F] md:text-3xl">
            {event.title ?? 'Без названия'}
          </h3>
          {event.description && (
            <div className="relative mt-4 max-h-28 overflow-hidden">
              <p className="line-clamp-4 whitespace-pre-line text-sm leading-relaxed text-[#49454F]">
                {event.description}
              </p>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent"
              />
            </div>
          )}
        </div>
      </Link>
    </motion.article>
  )
}

export default function Events() {
  const { events, loading, loadError } = useNews()
  const upcomingEvents = events
    .filter((event) => !event.archived)
    .sort((first, second) => second.id - first.id)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (loading || loadError || upcomingEvents.length < 2) return

    const intervalId = window.setInterval(() => {
      const container = carouselRef.current
      if (!container) return

      const slides = getCarouselSlides(container)
      if (slides.length < 2) return

      const currentIndex = getCenteredSlideIndex(container, slides)
      const nextSlide = slides[(currentIndex + 1) % slides.length]
      scrollToSlide(container, nextSlide)
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [loading, loadError, upcomingEvents.length])

  return (
    <section id="events" className="bg-[#F8F9FA] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#C1694F]">
            Что намечается
          </p>
          <h2 className="font-serif text-4xl font-bold text-[#1C1B1F] md:text-5xl">
            События и анонсы
          </h2>
        </div>

        {loading && <LoadingSpinner label="Загрузка событий" />}
        {loadError && <p role="alert" className="text-sm text-red-700">{loadError}</p>}
        {!loading && !loadError && upcomingEvents.length === 0 && (
          <p className="text-sm text-[#79747E]">Новых событий пока нет.</p>
        )}

        <div
          ref={carouselRef}
          role="region"
          aria-label="Лента ближайших событий"
          tabIndex={0}
          className="relative flex snap-x snap-mandatory items-center gap-6 overflow-x-auto overscroll-x-contain scroll-smooth py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{
            paddingInline: 'max(0px, calc((100% - min(80vw, 760px)) / 2))',
            scrollPaddingInline: 'max(0px, calc((100% - min(80vw, 760px)) / 2))',
          }}
        >
          {upcomingEvents.map((event) => (
            <EventSlide key={event.id} event={event} carouselRef={carouselRef} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/events"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#C1694F] px-8 py-3 text-sm font-semibold text-[#C1694F] transition-colors hover:bg-[#C1694F] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C1694F]"
          >
            Просмотреть все события
          </Link>
        </div>
      </div>
    </section>
  )
}
