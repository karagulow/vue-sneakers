import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

import { SneakerItem } from '@/types'

export const useFavoriteStore = defineStore('favorite', () => {
  const favorites = ref<SneakerItem[]>([])

  const loadFavoritesFromStorage = () => {
    const localFavorites = localStorage.getItem('favorites')
    if (localFavorites) {
      favorites.value = JSON.parse(localFavorites) as SneakerItem[]
    }
  }

  watch(
    favorites,
    (newFavorites) => {
      localStorage.setItem('favorites', JSON.stringify(newFavorites))
    },
    { deep: true },
  )

  loadFavoritesFromStorage()

  const addToFavorite = (item: SneakerItem) => {
    const index = favorites.value.findIndex((fav) => fav.id === item.id)

    if (index === -1) {
      item.isFavorite = true
      favorites.value.push(item)
    } else {
      item.isFavorite = false
      favorites.value.splice(index, 1)
    }
  }

  return { favorites, addToFavorite }
})
