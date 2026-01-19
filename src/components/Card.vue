<script setup lang="ts">
defineProps<{
  id: number
  title: string
  price: number
  imageUrl: string
  isFavorite?: boolean
  isAdded?: boolean
  onClickAdd: () => void
  onClickFavorite: () => void
}>()
</script>

<template>
  <div
    class="relative flex flex-col border border-slate-100 rounded-3xl p-5 bg-white cursor-pointer hover:-translate-y-2 hover:shadow-xl transition duration-300"
  >
    <img
      class="absolute top-5 left-5"
      :src="isFavorite ? '/like-2.svg' : '/like-1.svg'"
      alt="Like"
      @click="onClickFavorite"
    />
    <div class="grow">
      <img class="aspect-square object-contain" :src="imageUrl" alt="Sneaker" />
      <p class="mt-2">{{ title }}</p>
    </div>

    <div class="flex justify-between mt-5">
      <div class="flex flex-col">
        <span class="text-slate-400">Цена:</span>
        <b>{{ price }} руб.</b>
      </div>

      <img
        :src="isAdded ? '/checked.svg' : '/plus.svg'"
        :alt="isAdded ? 'Checked' : 'Plus'"
        @click="onClickAdd"
      />
    </div>
  </div>
</template>
