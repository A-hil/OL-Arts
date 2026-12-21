'use client'

import { useState } from 'react'
import { Pencil } from 'lucide-react'
import ArtworkFormDialog from '../components/ArtworkFormDialog'
import { saveGalleryArtwork } from '../lib/gallery'
import type { GalleryFormValues, GalleryItem } from '../types/gallery'

type EditArtworkProps = {
  item: GalleryItem
  onUpdated: (item: GalleryItem) => void
}

export default function EditArtwork({ item, onUpdated }: EditArtworkProps) {
  const [isOpen, setIsOpen] = useState(false)

  const initialValues: GalleryFormValues = {
    title: item.title,
    category: item.category,
    description: item.description ?? '',
    price: item.price.replace(/ руб\.$/, ''),
    status: item.status,
    image: item.image,
    year: item.year,
    is_tall: item.is_tall,
    materials: item.materials,
    width: item.width === null ? '' : String(item.width),
    height: item.height === null ? '' : String(item.height),
  }

  async function updateArtwork(values: GalleryFormValues) {
    const updatedItem = await saveGalleryArtwork(values, item.id)
    onUpdated(updatedItem)
    setIsOpen(false)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Редактировать: ${item.title}`}
        title="Редактировать"
        className="rounded p-2 text-[#92938d] hover:bg-yellow-50 hover:text-yellow-700"
      >
        <Pencil size={15} />
      </button>
      {isOpen && (
        <ArtworkFormDialog
          title="Редактировать работу"
          initialValues={initialValues}
          onClose={() => setIsOpen(false)}
          onSubmit={updateArtwork}
        />
      )}
    </>
  )
}
