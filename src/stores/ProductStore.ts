import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

import { Filters, SneakerItem } from '@/types'

export const useProductStore = defineStore('product', () => {
  const products = ref<SneakerItem[]>([])

  const fetchProducts = async (filters: Filters) => {
    try {
      const params: Record<string, string> = {
        sortBy: filters.sortBy,
      }

      if (filters.searchQuery) {
        params.title = `*${filters.searchQuery}*`
      }

      const { data } = await axios.get<SneakerItem[]>(
        `${import.meta.env.VITE_DATABASE_URL}/items`,
        {
          params,
        },
      )
      products.value = data.map((obj) => ({
        ...obj,
        isFavorite: false,
        favoriteId: null,
        isAdded: false,
      }))
    } catch (e) {
      console.error(e)
    }
  }

  return {
    products,
    fetchProducts,
  }
})
