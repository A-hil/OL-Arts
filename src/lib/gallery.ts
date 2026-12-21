import type { GalleryFormValues, GalleryItem, Status } from '../types/gallery'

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

enum StatusEnum {
  Available = 'В наличии',
  Sold = 'Продано',
  Reserved = 'Зарезервировано',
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
  const status = item.status
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    description: item.description,
    price: `${item.price} руб.`,
    status: StatusEnum[status[0] as keyof typeof StatusEnum],
    image: item.image,
    year: item.year,
    is_tall: item.is_tall,
    materials: item.materials,
    width: item.width,
    height: item.height,
  }
}
