import { afterEach, describe, expect, it, vi } from 'vitest'
import type { GalleryFormValues } from '../types/gallery'
import { saveGalleryArtwork } from './gallery'

const formValues: GalleryFormValues = {
  title: 'Дом у моря',
  category: 'Живопись',
  description: 'Тестовая работа',
  price: '12000',
  status: 'Продано',
  image: '/artwork.jpg',
  year: 2026,
  is_tall: false,
  materials: ['Холст', 'Масло'],
  width: '40',
  height: '60',
}

const apiItem = {
  id: 7,
  title: formValues.title,
  category: formValues.category,
  description: formValues.description,
  price: 12000,
  status: [formValues.status],
  image: formValues.image,
  year: formValues.year,
  is_tall: formValues.is_tall,
  materials: formValues.materials,
  width: 40,
  height: 60,
}

function mockFetchResponse(body: unknown, status = 200) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(
      new Response(JSON.stringify(body), {
        status,
        headers: { 'Content-Type': 'application/json' },
      }),
    ),
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('saveGalleryArtwork', () => {
  it('creates an artwork and converts the API response', async () => {
    mockFetchResponse({ item: apiItem }, 201)

    const result = await saveGalleryArtwork(formValues)

    expect(fetch).toHaveBeenCalledWith('/api/data/Gallery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formValues),
    })
    expect(result).toMatchObject({
      id: 7,
      price: '12000 руб.',
      status: 'Продано',
      width: 40,
      height: 60,
    })
  })

  it('updates an artwork using PATCH and its id', async () => {
    mockFetchResponse({ item: apiItem })

    await saveGalleryArtwork(formValues, 7)

    expect(fetch).toHaveBeenCalledWith('/api/data/Gallery', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formValues, id: 7 }),
    })
  })

  it('uses the default status when the API returns no status', async () => {
    mockFetchResponse({ item: { ...apiItem, status: null } })

    const result = await saveGalleryArtwork(formValues)

    expect(result.status).toBe('В наличии')
  })

  it('reports an API error message', async () => {
    mockFetchResponse({ message: 'Некорректная цена' }, 400)

    await expect(saveGalleryArtwork(formValues)).rejects.toThrow('Некорректная цена')
  })
})
