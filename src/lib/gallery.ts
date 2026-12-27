import { isGalleryStatus, type GalleryFormValues, type GalleryItem } from '../types/gallery'

type GalleryApiItem = {
  id: number
  title: string
  category: string
  description?: string
  price: number
  status: string[] | null
  image: string
  year: number
  is_tall: boolean
  materials: string[]
  width: number | null
  height: number | null
}

export async function saveGalleryArtwork(values: GalleryFormValues, id?: number): Promise<GalleryItem> {

  const response = await fetch('/api/data/Gallery', {
    method: id === undefined ? 'POST' : 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(id === undefined ? values : { ...values, id }),
  })
  const result: { item?: GalleryApiItem; message?: string } = await response.json()
  if (!response.ok || !result.item) {
    throw new Error(result.message ?? 'Не удалось сохранить работу')
  }

  const item = result.item
  const status = item.status?.[0]
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    description: item.description,
    price: `${item.price} руб.`,
    status: isGalleryStatus(status) ? status : 'В наличии',
    image: item.image,
    year: item.year,
    is_tall: item.is_tall,
    materials: item.materials,
    width: item.width,
    height: item.height,
  }
}
