<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { useCartStore } from '@/stores/CartStore'

const cartStore = useCartStore()
const { totalPrice } = storeToRefs(cartStore)
const { openDrawer } = cartStore
</script>

<template>
  <header class="flex justify-between items-center border-b border-slate-100 p-4 md:px-10 md:py-8">
    <router-link to="/">
      <div class="flex items-center gap-4">
        <img class="size-10" src="/logo.png" alt="Logo" />
        <div>
          <h2 class="text-xl font-bold uppercase">Vue Sneakers</h2>
          <p class="text-slate-500">Магазин лучших кроссовок</p>
        </div>
      </div>
    </router-link>

    <ul class="flex items-center gap-4 sm:gap-6 lg:gap-10">
      <li
        class="flex items-center gap-3 text-gray-500 hover:text-black cursor-pointer transition"
        @click="openDrawer"
      >
        <img class="min-w-5" src="/cart.svg" alt="Cart" /><b class="hidden sm:block"
          >{{ totalPrice }} руб.</b
        >
      </li>
      <router-link to="/favorites">
        <li
          class="flex items-center gap-3 text-gray-500 hover:text-black cursor-pointer transition"
        >
          <img class="min-w-5" src="/heart.svg" alt="Heart" /><span class="hidden lg:block"
            >Закладки</span
          >
        </li>
      </router-link>
      <li class="flex items-center gap-3 text-gray-500 hover:text-black cursor-pointer transition">
        <img class="min-w-5" src="/profile.svg" alt="User" /><span class="hidden lg:block"
          >Профиль</span
        >
      </li>
    </ul>
  </header>
</template>
