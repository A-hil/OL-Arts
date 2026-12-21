'use client'

import { useState, type FormEvent, type KeyboardEvent } from 'react'
import { Plus, X } from 'lucide-react'
import { CATEGORIES } from '../data/artwork-content'
import type { GalleryFormValues, Status, ArtworkFormDialogProps } from '../types/gallery'

const STATUSES: Status[] = ['В наличии', 'Продано', 'Зарезервировано']


export default function ArtworkFormDialog({
  title,
  initialValues,
  onClose,
  onSubmit,
}: ArtworkFormDialogProps) {
  const [form, setForm] = useState<GalleryFormValues>(initialValues)
  const [materialInput, setMaterialInput] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function handleMaterialKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      const material = materialInput.trim()
    if (!material) return
    setForm((current) => {
    const alreadyExists = current.materials.some((existing) => {
      return existing.toLowerCase() === material.toLowerCase()
    })
    if (alreadyExists) {
      return current
    }
    return {
      ...current,
      materials: [...current.materials, material],
    }
  })
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)
    setError(null)
    try {
      const pendingMaterial = materialInput.trim()
      const materials = pendingMaterial && !form.materials.some(
        (material) => material.toLowerCase() === pendingMaterial.toLowerCase()
      ) ? [...form.materials, pendingMaterial] : form.materials
      await onSubmit({ ...form, materials })
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Не удалось сохранить работу')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/35 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="artwork-dialog-title"
        className="my-auto max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-[#e5e5df] bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-[#ecece7] px-6 py-4">
          <h2 id="artwork-dialog-title" className="font-serif text-xl font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="rounded p-2 text-[#777871] hover:bg-[#f4f4f1]"
          >
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <label className="block text-xs font-medium text-[#65665f]">
            Название
            <input
              required
              value={form.title}
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
              className="mt-1.5 h-10 w-full rounded-md border border-[#dfdfd9] px-3 text-sm text-[#242522] outline-none focus:border-[#a65c46]"
            />
          </label>

          <label className="block text-xs font-medium text-[#65665f]">
            Описание
            <textarea
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              rows={4}
              placeholder="Расскажите о работе"
              className="mt-1.5 w-full resize-y rounded-md border border-[#dfdfd9] px-3 py-2 text-sm text-[#242522] outline-none focus:border-[#a65c46]"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-medium text-[#65665f]">
              Категория
              <select
                required
                value={form.category}
                onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                className="mt-1.5 h-10 w-full rounded-md border border-[#dfdfd9] bg-white px-3 text-sm text-[#242522] outline-none focus:border-[#a65c46]"
              >
                <option value="" disabled>Выберите категорию</option>
                {CATEGORIES.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
            <label className="block text-xs font-medium text-[#65665f]">
              Статус
              <select
                value={form.status}
                onChange={(event) => {
                  const status = STATUSES.find((value) => value === event.target.value)
                  if (status) setForm((current) => ({ ...current, status }))
                }}
                className="mt-1.5 h-10 w-full rounded-md border border-[#dfdfd9] bg-white px-3 text-sm text-[#242522] outline-none focus:border-[#a65c46]"
              >
                {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-medium text-[#65665f]">
              Цена, руб.
              <input
                required
                type="number"
                min="0"
                step="1"
                value={form.price}
                onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
                placeholder="680"
                className="mt-1.5 h-10 w-full rounded-md border border-[#dfdfd9] px-3 text-sm text-[#242522] outline-none focus:border-[#a65c46]"
              />
            </label>
            <label className="block text-xs font-medium text-[#65665f]">
              Год
              <input
                required
                type="number"
                min="1000"
                max="9999"
                value={form.year}
                onChange={(event) => setForm((current) => ({ ...current, year: Number(event.target.value) }))}
                className="mt-1.5 h-10 w-full rounded-md border border-[#dfdfd9] px-3 text-sm text-[#242522] outline-none focus:border-[#a65c46]"
              />
            </label>
          </div>

          <label className="flex cursor-pointer items-center justify-between rounded-md border border-[#dfdfd9] px-4 py-3">
            <span>
              <span className="block text-sm font-medium text-[#4f504a]">Формат работы</span>
              <span className="mt-0.5 block text-xs text-[#85867f]">
                {form.is_tall ? 'Расширенный формат' : 'Обычный формат'}
              </span>
            </span>
            <span className="relative inline-flex">
              <input
                type="checkbox"
                role="switch"
                checked={form.is_tall}
                onChange={(event) => setForm((current) => ({ ...current, is_tall: event.target.checked }))}
                aria-label="Высокий формат работы"
                className="peer sr-only"
              />
              <span className="h-6 w-11 rounded-full bg-[#d6d6d0] transition-colors peer-checked:bg-[#a65c46] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#a65c46] after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:after:translate-x-5" />
            </span>
          </label>

          <label className="block text-xs font-medium text-[#65665f]">
            Ссылка на изображение
            <input
              required
              value={form.image}
              onChange={(event) => setForm((current) => ({ ...current, image: event.target.value }))}
              placeholder="https://... или photo-..."
              className="mt-1.5 h-10 w-full rounded-md border border-[#dfdfd9] px-3 text-sm text-[#242522] outline-none focus:border-[#a65c46]"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-medium text-[#65665f]">
              Ширина, см
              <input
                type="number"
                min="0"
                step="any"
                value={form.width}
                onChange={(event) => setForm((current) => ({ ...current, width: event.target.value }))}
                className="mt-1.5 h-10 w-full rounded-md border border-[#dfdfd9] px-3 text-sm text-[#242522] outline-none focus:border-[#a65c46]"
              />
            </label>
            <label className="block text-xs font-medium text-[#65665f]">
              Высота, см
              <input
                type="number"
                min="0"
                step="any"
                value={form.height}
                onChange={(event) => setForm((current) => ({ ...current, height: event.target.value }))}
                className="mt-1.5 h-10 w-full rounded-md border border-[#dfdfd9] px-3 text-sm text-[#242522] outline-none focus:border-[#a65c46]"
              />
            </label>
          </div>

          <div>
            <label htmlFor="artwork-material-input" className="block text-xs font-medium text-[#65665f]">
              Материалы
            </label>
            <div className="mt-1.5 rounded-md border border-[#dfdfd9] bg-white p-2 focus-within:border-[#a65c46]">
              {form.materials.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-2">
                  {form.materials.map((material, index) => (
                    <span
                      key={`${material}-${index}`}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e5d4ce] bg-[#fbf6f4] py-1 pl-2.5 pr-1 text-xs text-[#5f514c]"
                    >
                      {material}
                      <button
                        type="button"
                        onClick={() => setForm((current) => ({
                          ...current,
                          materials: current.materials.filter((_, materialIndex) => materialIndex !== index),
                        }))}
                        aria-label={`Удалить материал ${material}`}
                        className="rounded-full p-1 text-[#8b6b5e] transition-colors hover:bg-[#f0e2dd] hover:text-[#a65c46]"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <input
                  id="artwork-material-input"
                  type="text"
                  value={materialInput}
                  onChange={(event) => setMaterialInput(event.target.value)}
                  onKeyDown={handleMaterialKeyDown}
                  placeholder="Введите материал"
                  className="h-9 min-w-0 flex-1 px-1 text-sm text-[#242522] outline-none placeholder:text-[#92938d]"
                />
              </div>
            </div>
            <span className="mt-1 block text-xs font-normal text-[#85867f]">
              Нажмите Enter или «Добавить», чтобы добавить материал
            </span>
          </div>

          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

          <div className="flex justify-end gap-2 border-t border-[#ecece7] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-md px-4 text-sm text-[#62635d] hover:bg-[#f4f4f1]"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="h-10 rounded-md bg-[#292a26] px-4 text-sm font-medium text-white hover:bg-[#44453f] disabled:cursor-wait disabled:opacity-60"
            >
              {isSaving ? 'Сохраняем…' : 'Сохранить'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
