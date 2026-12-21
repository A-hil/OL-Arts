'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import ArtworkFormDialog from '../components/ArtworkFormDialog'
import { saveGalleryArtwork } from '../lib/gallery'
import type { GalleryFormValues, GalleryItem } from '../types/gallery'

const EMPTY_FORM: GalleryFormValues = {
  title: '',
  category: '',
  description: '',
  price: '',
  status: 'В наличии',
  image: '',
  year: 2026,
  is_tall: false,
  materials: [],
  width: '',
  height: '',
}

type AddArtworkProps = {
  onCreated: (item: GalleryItem) => void
}

export default function AddArtwork({ onCreated }: AddArtworkProps) {
  const [isOpen, setIsOpen] = useState(false)

  async function createArtwork(values: GalleryFormValues) {
    const item = await saveGalleryArtwork(values)
    onCreated(item)
    setIsOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#292a26] px-4 text-sm font-medium text-white transition-colors hover:bg-[#44453f]"
      >
        <Plus size={16} />
        Добавить работу
      </button>
      {isOpen && (
        <ArtworkFormDialog
          title="Новая работа"
          initialValues={EMPTY_FORM}
          onClose={() => setIsOpen(false)}
          onSubmit={createArtwork}
        />
      )}
    </>
  )
}
