export type Status = 'В наличии' | 'Продано' | 'Зарезервировано';

export function isGalleryStatus(value: string | undefined): value is Status {
  return value === 'В наличии' || value === 'Продано' || value === 'Зарезервировано'
}

export type GalleryItem = {
  id: number
  title: string
  category: string
  description?: string
  price: string
  status: Status
  image: string
  year: number
  is_tall: boolean
  materials: string[]
  width: number | null
  height: number | null
}

export type GalleryFormValues = {
  title: string
  category: string
  description: string
  price: string
  status: Status
  image: string
  year: number
  is_tall: boolean
  materials: string[]
  width: string
  height: string
}

export type ArtworkDrawerProps = {
  item: GalleryItem | null
  open: boolean
  onClose: () => void
  onAddToCart: (item: GalleryItem) => Promise<void>
  category?: GalleryItem['category']
}

export type ArtworkFormDialogProps = {
  title: string
  initialValues: GalleryFormValues
  onClose: () => void
  onSubmit: (values: GalleryFormValues) => Promise<void>
}