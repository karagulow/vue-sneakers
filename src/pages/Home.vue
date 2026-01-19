<script setup lang="ts">
import { onMounted, reactive, watch } from 'vue'
import { storeToRefs } from 'pinia'
import debounce from 'lodash.debounce'

import type { Filters } from '../types'
import { useCartStore } from '@/stores/CartStore'
import { useFavoriteStore } from '@/stores/FavoriteStore'
import { useProductStore } from '@/stores/ProductStore'
import CardList from '../components/CardList.vue'

const cartStore = useCartStore()
const { cart } = storeToRefs(cartStore)

const favoriteStore = useFavoriteStore()
const { favorites } = storeToRefs(favoriteStore)

const productStore = useProductStore()
const { products } = storeToRefs(productStore)
const { fetchProducts } = productStore

const filters = reactive<Filters>({
  sortBy: 'title',
  searchQuery: '',
})

const onChangeSelect = (event: Event) => {
  const target = event.target as HTMLSelectElement
  filters.sortBy = target.value
}

const onChangeSearch = debounce((event: Event) => {
  const target = event.target as HTMLInputElement
  filters.searchQuery = target.value
}, 300)

onMounted(async () => {
  await fetchProducts(filters)

  products.value = products.value.map((product) => ({
    ...product,
    isFavorite: favorites.value.some((fav) => fav.id === product.id),
    isAdded: cart.value.some((cartItem) => cartItem.id === product.id),
  }))
})

watch(
  cart,
  () => {
    products.value = products.value.map((product) => ({
      ...product,
      isAdded: cart.value.some((cartItem) => cartItem.id === product.id),
    }))
  },
  { deep: true },
)

watch(filters, () => fetchProducts(filters), { deep: true })
</script>

<template>
  <div class="flex flex-col lg:flex-row gap-6 justify-between lg:items-center mb-6">
    <h2 class="text-3xl font-bold">Все кроссовки</h2>

    <div class="grid grid-cols-2 sm:flex items-center gap-4">
      <select
        class="w-full sm:w-fit py-2 px-3 border border-gray-200 rounded-md outline-none"
        @change="onChangeSelect"
      >
        <option value="name">По названию</option>
        <option value="price">По цене (дешевые)</option>
        <option value="-price">По цене (дорогие)</option>
      </select>

      <div class="relative w-full sm:w-fit">
        <img class="absolute left-4 top-3" src="/search.svg" alt="Search" />
        <input
          class="w-full border border-gray-200 rounded-md py-2 pl-11 pr-4 outline-none focus:border-gray-400 transition"
          type="text"
          placeholder="Поиск..."
          @input="onChangeSearch"
        />
      </div>
    </div>
  </div>

  <CardList :items="products" />
</template>
