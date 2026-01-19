<script setup lang="ts">
import CardList from '../components/CardList.vue'
import { useFavoriteStore } from '@/stores/FavoriteStore'

const { favorites } = useFavoriteStore()
</script>

<template>
  <h2 class="text-3xl font-bold mb-8">Мои закладки</h2>

  <CardList :items="favorites" />
</template>
