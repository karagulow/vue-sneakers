<script setup lang="ts">
import { useCartStore } from '@/stores/CartStore'
import { useFavoriteStore } from '@/stores/FavoriteStore'
import type { SneakerItem } from '../types'
import Card from './Card.vue'

defineProps<{
  items: SneakerItem[]
}>()

const { onClickAddPlus: onClickAdd } = useCartStore()
const { addToFavorite: onClickFavorite } = useFavoriteStore()
</script>

<template>
  <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" v-auto-animate>
    <Card
      v-for="item in items"
      :key="item.id"
      :id="item.id"
      :title="item.title"
      :price="item.price"
      :image-url="item.imageUrl"
      :is-favorite="item.isFavorite"
      :is-added="item.isAdded"
      :onClickAdd="() => onClickAdd(item)"
      :onClickFavorite="() => onClickFavorite(item)"
    />
  </div>
</template>
