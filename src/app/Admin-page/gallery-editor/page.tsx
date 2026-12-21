'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Search, Trash2 } from 'lucide-react'
import AddArtwork from '../../../hooks/useAddArtwork'
import EditArtwork from '../../../hooks/useEditArtwork'
import { useGallery } from '../../../hooks/useGallery'
import { CATEGORIES } from '../../../data/artwork-content'
import { statusStyle } from '../../../types/statusStyle'
import type { Status } from '../../../types/gallery'

const STATUSES: Status[] = ['В наличии', 'Продано', 'Зарезервировано']

export default function AdminPage() {
  const { items, setItems, loadError } = useGallery()
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('Все')
  const [statusFilter, setStatusFilter] = useState('Все статусы')

  const categories = ['Все', ...new Set([...CATEGORIES, ...items.map((item) => item.category)])]
  const filteredItems = items.filter((item) => {
    const searchText = `${item.title} ${item.category}`.toLowerCase()
    return (
      searchText.includes(query.trim().toLowerCase()) &&
      (categoryFilter === 'Все' || item.category === categoryFilter) &&
      (statusFilter === 'Все статусы' || item.status === statusFilter)
    )
  })

  async function deleteArtwork(id: number) {
    try {
      const response = await fetch('/api/data/Gallery', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      const result: { message?: string } = await response.json()
      if (!response.ok) throw new Error(result.message ?? 'Не удалось удалить работу')
      setItems((currentItems) => currentItems.filter((item) => item.id !== id))
    } catch (error) {
      console.error('Не удалось удалить работу:', error)
      alert(error instanceof Error ? error.message : 'Не удалось удалить работу')
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-[#242522]">
      <header className="border-b border-[#e7e7e2] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="На главную">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#a65c46] font-serif text-sm font-bold text-white">N</span>
            <span className="text-sm font-semibold tracking-wide">
              OL ARTS <span className="ml-2 font-normal text-[#92938d]">/ Администрирование</span>
            </span>
          </Link>
          <div className="flex items-center gap-5">
            <Link href="/Admin-page" className="text-sm text-[#62635d] transition-colors hover:text-[#a65c46]">
              Все разделы
            </Link>
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#62635d] transition-colors hover:text-[#a65c46]">
              Открыть сайт <ArrowUpRight size={15} strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-[#8b6b5e]">Каталог</p>
            <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Работы галереи</h1>
            <p className="mt-2 text-sm text-[#777871]">Управление произведениями и их статусом</p>
          </div>
          <AddArtwork onCreated={(item) => setItems((currentItems) => [...currentItems, item])} />
        </div>

        <section aria-label="Сводка каталога" className="mt-8 grid grid-cols-2 border-y border-[#e3e3dd] bg-white sm:grid-cols-3">
          <div className="border-r border-[#e3e3dd] px-5 py-4 sm:px-6">
            <p className="text-xs text-[#85867f]">Всего работ</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{items.length}</p>
          </div>
          <div className="px-5 py-4 sm:border-r sm:border-[#e3e3dd] sm:px-6">
            <p className="text-xs text-[#85867f]">В наличии</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">
              {items.filter((item) => item.status === 'В наличии').length}
            </p>
          </div>
          <div className="col-span-2 hidden px-6 py-4 sm:col-span-1 sm:block">
            <p className="text-xs text-[#85867f]">Последние изменение</p>
            <p className="mt-2 text-sm font-medium">...</p>
          </div>
        </section>

        {loadError && <p role="alert" className="mt-5 text-sm text-red-700">{loadError}</p>}

        <section className="mt-8" aria-label="Список работ">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-sm font-semibold">
              Каталог <span className="ml-1 font-normal text-[#85867f]">{filteredItems.length}</span>
            </h2>
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="relative block sm:w-64">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#969790]" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Поиск по каталогу"
                  className="h-10 w-full rounded-md border border-[#dfdfd9] bg-white pl-9 pr-3 text-sm outline-none transition focus:border-[#a65c46]"
                />
              </label>
              <select
                aria-label="Фильтр по категории"
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="h-10 rounded-md border border-[#dfdfd9] bg-white px-3 text-sm text-[#4f504a] outline-none focus:border-[#a65c46]"
              >
                {categories.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
              <select
                aria-label="Фильтр по статусу"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="h-10 rounded-md border border-[#dfdfd9] bg-white px-3 text-sm text-[#4f504a] outline-none focus:border-[#a65c46]"
              >
                <option value="Все статусы">Все статусы</option>
                {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>
          </div>

          <div className="overflow-hidden rounded-md border border-[#e3e3dd] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-190 border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#e9e9e4] bg-[#fbfbfa] text-[11px] font-medium uppercase tracking-[0.08em] text-[#898a83]">
                    <th className="px-5 py-3">Работа</th>
                    <th className="px-4 py-3">Категория</th>
                    <th className="px-4 py-3">Год</th>
                    <th className="px-4 py-3">Цена</th>
                    <th className="px-4 py-3">Статус</th>
                    <th className="px-5 py-3 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="border-b border-[#efefeb] last:border-0 hover:bg-[#fdfdfc]">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded bg-[#f1eeea] text-[#a79b91]">
                            {item.image && (
                              <Image
                                src={item.image}
                                alt={item.title}
                                width={44}
                                height={44}
                                unoptimized
                                className="h-full w-full object-cover"
                              />
                            )}
                          </div>
                          <span className="text-sm font-medium">{item.title}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#62635d]">{item.category}</td>
                      <td className="px-4 py-3 text-sm tabular-nums text-[#62635d]">{item.year}</td>
                      <td className="px-4 py-3 text-sm font-medium tabular-nums">{item.price}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex rounded px-2 py-1 text-xs ${statusStyle(item.status)}`}>{item.status}</span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex justify-end gap-1">
                          <EditArtwork
                            item={item}
                            onUpdated={(updatedItem) => setItems((currentItems) =>
                              currentItems.map((currentItem) =>
                                currentItem.id === updatedItem.id ? updatedItem : currentItem
                              )
                            )}
                          />
                          <button
                            type="button"
                            onClick={() => deleteArtwork(item.id)}
                            aria-label={`Удалить: ${item.title}`}
                            title="Удалить"
                            className="rounded p-2 text-[#92938d] hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredItems.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-14 text-center text-sm text-[#85867f]">
                        Ничего не найдено
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
