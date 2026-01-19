export interface SneakerItem {
  id: number
  title: string
  price: number
  imageUrl: string
  isFavorite?: boolean
  favoriteId?: number | null
  isAdded?: boolean
}

export interface Filters {
  sortBy: string
  searchQuery: string
}

export interface OrderResponse {
  id: number
}
