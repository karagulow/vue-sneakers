<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { useCartStore } from '@/stores/CartStore'
import CartItem from './CartItem.vue'

const cartStore = useCartStore()
const { cart } = storeToRefs(cartStore)
const { removeFromCart } = cartStore
</script>

<template>
  <div class="flex flex-col gap-3 flex-1" v-auto-animate>
    <CartItem
      v-for="item in cart"
      :key="item.id"
      :id="item.id"
      :title="item.title"
      :price="item.price"
      :image-url="item.imageUrl"
      @on-click-remove="() => removeFromCart(item)"
    />
  </div>
</template>
