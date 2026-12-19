'use client'

import { useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import LoadingSpinner from '../../components/LoadingSpinner'
import { useNews } from '../../hooks/useNews'
import Image from 'next/image'

const categories = ['Все', 'Выставки и вернисажи', 'Пленэры', 'Мастер-классы', 'Новости', 'Архив']


function EventPhotos({
  images,
  mainImage,
  title,
}: {
  images: string[]
  mainImage: number | null
  title: string | null
}) {
  const galleryRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const startIndex =
    mainImage !== null && mainImage >= 0 && mainImage < images.length ? mainImage : 0
  const orderedImages = [...images.slice(startIndex), ...images.slice(0, startIndex)]

  function scrollToImage(index: number) {
    const gallery = galleryRef.current
    if (!gallery) return

    gallery.scrollTo({ left: index * gallery.clientWidth, behavior: 'smooth' })
  }

  if (orderedImages.length === 0) return null

  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-surface">
      <div
        ref={galleryRef}
        role="region"
        aria-label={`Фотографии публикации: ${title ?? 'Без названия'}`}
        onScroll={(event) => {
          const gallery = event.currentTarget
          if (gallery.clientWidth > 0) {
            setCurrentIndex(Math.round(gallery.scrollLeft / gallery.clientWidth))
          }
        }}
        className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {orderedImages.map((image, index) => (
          <div key={`${index}-${image}`} className="relative h-full w-full shrink-0 snap-center">
            <Image
              src={image}
              alt={`${title ?? 'Изображение публикации'} — фото ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1360px) 680px, 680px"
              loading="lazy"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {orderedImages.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Предыдущее фото"
            onClick={() => scrollToImage((currentIndex - 1 + orderedImages.length) % orderedImages.length)}
            className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white"
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <button
            type="button"
            aria-label="Следующее фото"
            onClick={() => scrollToImage((currentIndex + 1) % orderedImages.length)}
            className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white"
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
          <div
            role="group"
            aria-label="Выбрать фотографию"
            className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/25 px-3 py-2 backdrop-blur-sm"
          >
            {orderedImages.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Фото ${index + 1} из ${orderedImages.length}`}
                aria-pressed={index === currentIndex}
                onClick={() => scrollToImage(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? 'w-5 bg-white' : 'w-2 bg-white/60 hover:bg-white/90'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function EventsPage() {
  const [category, setCategory] = useState('Все')
  const { events, loading, loadError } = useNews()

  const visibleEvents = useMemo(() => events.filter((event) => {
    if (category === 'Все') return true
    if (category === 'Архив') return event.archived
    return !event.archived && event.category === category
  }), [category, events])
  const latestEvents = events.slice(0, 5)
  const upcomingEvents = events.filter((event) => !event.archived).slice(0, 3)
  const interestingEvents = events.filter((event) => !event.archived).slice(3, 6)

  function jumpToEvent(id: number) {
    const target = events.find((event) => event.id === id)
    console.log('Прыжок к событию', id, target)
    if (!target) return

    setCategory(target.archived ? 'Архив' : 'Все')
    window.setTimeout(() => {
      document.getElementById(`event-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-surface font-sans text-ink">
      <Header />
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-5 pb-16 pt-20 md:px-10 md:pb-20 md:pt-24">
        <div className="pb-9">
          <p className="mb-6 text-sm text-ink-muted">
            <a href="/" className="hover:text-terracotta">Главная</a>
            <span className="mx-3">/</span>
            События и новости
          </p>
          <h1 className="font-serif text-[42px] leading-tight tracking-[-0.035em] md:text-6xl">
            События <span className="italic text-terracotta">и новости</span>
          </h1>
        </div>

        <div className="mb-6 border-y border-border">
          <div role="tablist" aria-label="Категории новостей" className="flex min-w-0 gap-6 overflow-x-auto md:gap-8">
            {categories.map((item) => (
              <button
                role="tab"
                aria-selected={item === category}
                key={item}
                onClick={() => setCategory(item)}
                className={`min-h-16 shrink-0 border-b-2 pt-0.5 text-sm transition-colors ${
                  item === category
                    ? 'border-terracotta text-terracotta'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[190px_minmax(0,1fr)] xl:grid-cols-[210px_minmax(0,680px)_250px] xl:gap-9">
          <aside className="hidden min-w-0 lg:sticky lg:top-8 lg:block">
            <h2 className="mb-3 font-serif text-xl">Последние новости</h2>
            {latestEvents.map((item) => (
              <button
                key={item.id}
                onClick={() => jumpToEvent(item.id)}
                className="group block w-full border-b border-border py-5 text-left"
              >
                <span className="mb-2 block text-sm leading-6 group-hover:text-terracotta">
                  {item.title || 'Без названия'}
                </span>
                <span className="block text-xs text-ink-muted">
                  {[item.category, item.date].filter(Boolean).join(' · ')}
                </span>
              </button>
            ))}
          </aside>

          <section aria-label="Лента публикаций" className="min-w-0">
            {loading && <LoadingSpinner label="Загрузка публикаций" />}
            {loadError && <p role="alert" className="rounded-2xl border border-red-200 bg-white p-8 text-sm text-red-700">{loadError}</p>}
            {!loading && !loadError && visibleEvents.length === 0 && (
              <p className="rounded-2xl border border-border bg-white p-8 text-sm text-ink-muted">
                В этой категории пока нет публикаций.
              </p>
            )}
            <div className="space-y-6">
              {visibleEvents.map((event) => {
                return (
                  <article
                    key={event.id}
                    id={`event-${event.id}`}
                    className="overflow-hidden rounded-2xl border border-border bg-white"
                  >
                    <EventPhotos
                      images={event.image}
                      mainImage={event.mainImage}
                      title={event.title}
                    />
                    <div className="p-6 md:p-8">
                      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                        {event.category && <span className="text-terracotta">{event.category}</span>}
                        {event.date && <span>{event.date}</span>}
                        {event.place?.trim() && (
                          <span className="inline-flex items-center gap-1">
                            <MapPin aria-hidden="true" size={14} strokeWidth={1.7} />
                            {event.place}
                          </span>
                        )}
                        {event.archived && <span>Архив</span>}
                      </div>
                      <h2 className="font-serif text-2xl leading-snug">
                        {event.title || 'Без названия'}
                      </h2>
                      {event.description && (
                        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-ink-muted">
                          {event.description}
                        </p>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <aside className="min-w-0 lg:col-start-2 xl:sticky xl:top-8 xl:col-start-auto">
            <section className="border-t border-border pt-7">
              <h2 className="mb-5 font-serif text-xl">Анонсы | Предстоящие события</h2>
              {upcomingEvents.map((event) => (
                <button
                  key={event.id}
                  onClick={() => jumpToEvent(event.id)}
                  className="mb-4 block w-full rounded-2xl border border-border bg-white p-5 text-left hover:border-terracotta"
                >
                  <span className="mb-3 block text-xs text-terracotta">{event.date}</span>
                  <span className="mb-3 block font-serif text-lg leading-snug">{event.title}</span>
                  <span className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                    {event.place}
                    
                  </span>
                </button>
              ))}
              {!loading && upcomingEvents.length === 0 && (
                <p className="text-sm text-ink-muted">Новых событий пока нет.</p>
              )}
            </section>

            <section className="mt-9 border-t border-border pt-7">
              <h2 className="mb-2 font-serif text-xl">Интересное</h2>
              <p className="mb-5 text-sm leading-6 text-ink-muted">
                Ещё публикации из мастерской и прошлых встреч.
              </p>
                {interestingEvents.map((event) => {
                  const image = event.image[event.mainImage ?? 0] ?? event.image[0]

                  return (
                    <button key={event.id} onClick={() => jumpToEvent(event.id)}>
                      {image && (
                        <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={image}
                            alt={event.title ?? 'Изображение публикации'}
                            fill
                            sizes="72px"
                            loading="lazy"
                            className="rounded-lg object-cover"
                          />
                        </div>
                      )}
                      {/* остальное содержимое карточки */}
                    </button>
                  )
                })}
              {!loading && interestingEvents.length === 0 && (
                <p className="text-sm text-ink-muted">Здесь появятся новые заметки и истории мастерской.</p>
              )}
            </section>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}
