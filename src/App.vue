<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { useCartStore } from './stores/CartStore'
import Header from './components/Header.vue'
import Drawer from './components/Drawer.vue'

const cartStore = useCartStore()
const { isDrawerOpen } = storeToRefs(cartStore)
</script>

<template>
  <div class="max-w-280 px-0 md:px-10 w-full m-auto">
    <div
      class="w-full min-h-screen md:min-h-[calc(100vh-80px)] my-0 md:my-10 bg-white md:shadow-xl rounded-none md:rounded-xl"
    >
      <Header />

      <div class="p-4 md:p-10">
        <router-view></router-view>
      </div>
    </div>
  </div>

  <Drawer v-show="isDrawerOpen" />
</template>
