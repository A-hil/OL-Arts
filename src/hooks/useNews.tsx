'use client'

import { useEffect, useState } from 'react'
import type { EventsItem } from '../types/news'

export function useNews() {
  const [events, setEvents] = useState<EventsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadEvents() {
      try {
        const response = await fetch('/api/data/News', { signal: controller.signal })
        
        if (!response.ok) {
          throw new Error(`Не удалось загрузить новости (${response.status})`)
        }

        const result: { events: EventsItem[] } = await response.json()
        console.log('Новости загружены:', result.events)
        setEvents(result.events)
        setLoadError(null)
      } catch (error) {
        if (controller.signal.aborted) return
        console.error('Не удалось загрузить новости:', error)
        setLoadError(error instanceof Error ? error.message : 'Не удалось загрузить новости')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadEvents()
    return () => controller.abort()
  }, [])

  return { events, setEvents, loading, loadError }
}
