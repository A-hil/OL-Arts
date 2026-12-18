export type EventsItem = {
  id: number
  title: string | null
  image: string[]
  mainImage: number | null
  date: string | null
  place: string | null
  category: string | null
  description: string | null
  archived: boolean
}

export type NewsFormValues = {
  title: string
  image: string[]
  date: string
  place: string
  category: string
  description: string
  archived: boolean
}
