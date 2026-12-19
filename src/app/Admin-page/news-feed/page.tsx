'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import LoadingSpinner from '../../../components/LoadingSpinner'
import { useNews } from '../../../hooks/useNews'
import type { EventsItem, NewsFormValues } from '../../../types/news'

const emptyForm: NewsFormValues = {
  title: '',
  image: [''],
  date: '',
  place: '',
  category: 'Новости',
  description: '',
  archived: false,
}

const categories = [
  'Выставки и вернисажи',
  'Пленэры',
  'Мастер-классы',
  'Новости',
]

export default function NewsFeedPage() {
  const { events, setEvents, loading, loadError } = useNews()
  const [form, setForm] = useState<NewsFormValues>(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const activeEditingId = editingId
    setSaving(true)
    setFormError(null)

    try {
      const response = await fetch('/api/data/news', {
        method: activeEditingId === null ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(activeEditingId === null ? form : { ...form, id: activeEditingId }),
      })
      const result: { event?: EventsItem; message?: string } = await response.json()
      const savedEvent = result.event

      if (!response.ok || !savedEvent) {
        throw new Error(result.message ?? 'Не удалось сохранить новость')
      }

      setEvents((currentEvents) => activeEditingId === null
        ? [savedEvent, ...currentEvents]
        : currentEvents.map((item) => item.id === savedEvent.id ? savedEvent : item))
      setForm(emptyForm)
      setEditingId(null)
    } catch (error) {
      console.error('Не удалось сохранить новость:', error)
      setFormError(error instanceof Error ? error.message : 'Не удалось сохранить новость')
    } finally {
      setSaving(false)
    }
  }

  function startEditing(item: EventsItem) {
    setEditingId(item.id)
    setForm({
      title: item.title ?? '',
      image: item.image.length > 0 ? [...item.image] : [''],
      date: item.date ?? '',
      place: item.place ?? '',
      category: item.category ?? 'Новости',
      description: item.description ?? '',
      archived: item.archived,
    })
    setFormError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEditing() {
    setEditingId(null)
    setForm(emptyForm)
    setFormError(null)
  }

  async function deleteEvent(id: number) {
    if (!window.confirm('Удалить эту новость?')) return

    try {
      const response = await fetch('/api/data/news', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      const result: { message?: string } = await response.json()

      if (!response.ok) {
        throw new Error(result.message ?? 'Не удалось удалить новость')
      }

      setEvents((currentEvents) => currentEvents.filter((item) => item.id !== id))
      if (editingId === id) cancelEditing()
    } catch (error) {
      console.error('Не удалось удалить новость:', error)
      setFormError(error instanceof Error ? error.message : 'Не удалось удалить новость')
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-[#242522]">
      <header className="border-b border-[#e7e7e2] bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link href="/Admin-page" className="text-sm text-[#62635d] hover:text-[#a65c46]">
            Все разделы
          </Link>
          <Link href="/events" className="text-sm text-[#62635d] hover:text-[#a65c46]">
            Открыть ленту
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <h1 className="font-serif text-3xl font-semibold">
          {editingId === null ? 'Редактор новостей и событий' : 'Редактирование новости'}
        </h1>
        <p className="mt-2 text-sm text-[#777871]">
          Добавленные записи сразу появятся в ленте сайта.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-5 rounded-xl border border-[#e3e3dd] bg-white p-6 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium">
            Заголовок
            <input
              required
              maxLength={180}
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              className="h-11 rounded-md border border-[#dfdfd9] px-3 font-normal"
            />
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Категория
            <select
              value={form.category}
              onChange={(event) => setForm({ ...form, category: event.target.value })}
              className="h-11 rounded-md border border-[#dfdfd9] bg-white px-3 font-normal"
            >
              {categories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Дата
            <input
              required
              placeholder="Например: 12 декабря 2026"
              value={form.date}
              onChange={(event) => setForm({ ...form, date: event.target.value })}
              className="h-11 rounded-md border border-[#dfdfd9] px-3 font-normal"
            />
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Место проведения
            <input
              value={form.place}
              onChange={(event) => setForm({ ...form, place: event.target.value })}
              className="h-11 rounded-md border border-[#dfdfd9] px-3 font-normal"
            />
          </label>

          <div className="grid gap-3 text-sm font-medium sm:col-span-2">
            Ссылки на изображения
            {form.image.map((image, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="url"
                  placeholder="https://..."
                  aria-label={`Ссылка на изображение ${index + 1}`}
                  value={image}
                  onChange={(event) => setForm((current) => ({
                    ...current,
                    image: current.image.map((currentImage, imageIndex) =>
                      imageIndex === index ? event.target.value : currentImage
                    ),
                  }))}
                  className="h-11 min-w-0 flex-1 rounded-md border border-[#dfdfd9] px-3 font-normal"
                />
                <button
                  type="button"
                  onClick={() => setForm((current) => ({
                    ...current,
                    image: current.image.filter((_, imageIndex) => imageIndex !== index),
                  }))}
                  className="shrink-0 text-sm text-red-700 hover:underline"
                >
                  Удалить
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setForm((current) => ({ ...current, image: [...current.image, ''] }))}
              className="min-h-10 justify-self-start text-sm text-[#a65c46] hover:underline"
            >
              + Добавить ссылку
            </button>
            <span className="text-xs font-normal text-[#777871]">
              Каждая ссылка сохранится в массиве изображений записи. Используйте постоянные публичные URL.
            </span>
          </div>

          <label className="grid gap-2 text-sm font-medium sm:col-span-2">
            Описание
            <textarea
              required
              rows={5}
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              className="rounded-md border border-[#dfdfd9] p-3 font-normal"
            />
          </label>

          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input
              type="checkbox"
              checked={form.archived}
              onChange={(event) => setForm({ ...form, archived: event.target.checked })}
            />
            Сразу поместить в архив
          </label>

          {formError && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{formError}</p>}

          <button
            type="submit"
            disabled={saving}
            className="h-11 rounded-md bg-[#292a26] px-5 text-sm font-medium text-white hover:bg-[#44453f] disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
          >
            {saving ? 'Сохраняю…' : editingId === null ? 'Добавить новость' : 'Сохранить изменения'}
          </button>
          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEditing}
              disabled={saving}
              className="h-11 rounded-md border border-[#dfdfd9] px-5 text-sm sm:col-span-2 sm:justify-self-start"
            >
              Отменить редактирование
            </button>
          )}
        </form>

        <section className="mt-12" aria-label="Сохраненные новости">
          <h2 className="font-serif text-2xl font-semibold">Сохранённые записи</h2>
          {loadError && <p role="alert" className="mt-4 text-sm text-red-700">{loadError}</p>}
          {loading && <LoadingSpinner label="Загрузка записей" />}
          {!loading && events.length === 0 && !loadError && (
            <p className="mt-4 text-sm text-[#777871]">Пока записей нет.</p>
          )}
          <ul className="mt-4 divide-y divide-[#e3e3dd] rounded-xl border border-[#e3e3dd] bg-white">
            {events.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-4 p-5">
                <div>
                  <h3 className="font-medium">{item.title || 'Без заголовка'}</h3>
                  <p className="mt-1 text-sm text-[#777871]">
                    {[item.category, item.date, item.place, item.archived ? 'Архив' : null].filter(Boolean).join(' · ')}
                  </p>
                </div>
                <div className="flex shrink-0 gap-4">
                  <button
                    type="button"
                    onClick={() => startEditing(item)}
                    disabled={saving}
                    className="text-sm text-[#a65c46] hover:underline"
                  >
                    Изменить
                  </button>
                  <button
                    type="button"
                    onClick={() => void deleteEvent(item.id)}
                    disabled={saving}
                    className="text-sm text-red-700 hover:underline"
                  >
                    Удалить
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
