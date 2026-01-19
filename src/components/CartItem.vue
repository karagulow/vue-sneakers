<script setup lang="ts">
const emit = defineEmits<{
  onClickRemove: []
}>()

defineProps<{
  id: number
  title: string
  imageUrl: string
  price: number
}>()
</script>

<template>
  <div class="flex items-center gap-4 border border-slate-100 p-4 rounded-xl">
    <img class="size-16" :src="imageUrl" :alt="title" />

    <div class="flex flex-col w-full">
      <p>{{ title }}</p>

      <div class="flex justify-between mt-2">
        <b>{{ price }} руб.</b>
        <img
          @click="emit('onClickRemove')"
          class="opacity-40 hover:opacity-100 cursor-pointer transition"
          src="/close.svg"
          alt="Close"
        />
      </div>
    </div>
  </div>
</template>
