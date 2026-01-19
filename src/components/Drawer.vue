<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import axios from 'axios'

import type { OrderResponse } from '../types'
import { useCartStore } from '@/stores/CartStore'
import DrawerHead from './DrawerHead.vue'
import CartItemList from './CartItemList.vue'
import InfoBlock from './InfoBlock.vue'

const cartStore = useCartStore()
const { cart, isDrawerOpen: drawerOpen, totalPrice, vatPrice } = storeToRefs(cartStore)
const { closeDrawer, clearCart } = cartStore

const isCreating = ref(false)
const orderId = ref<number | null>(null)

const createOrder = async () => {
  try {
    isCreating.value = true

    const { data } = await axios.post<OrderResponse>(
      `${import.meta.env.VITE_DATABASE_URL}/orders`,
      {
        items: cart.value,
        totalPrice: totalPrice.value,
        datetime: new Date().toISOString(),
      },
    )

    clearCart()

    orderId.value = data.id
  } catch (err) {
    console.log(err)
  } finally {
    isCreating.value = false
  }
}

const cartIsEmpty = computed(() => cart.value.length === 0)
const buttonDisabled = computed(() => isCreating.value || cartIsEmpty.value)
</script>

<template>
  <div
    class="hidden sm:block fixed top-0 left-0 h-full w-full bg-black/50 backdrop-blur-sm z-10 transition-opacity duration-300"
    :class="drawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'"
    @click="closeDrawer"
  ></div>

  <div
    class="fixed top-0 right-0 bg-white w-full sm:w-96 h-full p-4 sm:p-8 z-10 transition-transform duration-300 ease-in-out"
    :class="drawerOpen ? 'translate-x-0' : 'translate-x-full'"
  >
    <DrawerHead />

    <div v-if="!totalPrice || orderId" class="flex h-full items-center">
      <InfoBlock
        v-if="!totalPrice && !orderId"
        title="Корзина пустая"
        description="Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ."
        image-url="/package-icon.png"
      />
      <InfoBlock
        v-if="orderId"
        title="Заказ оформлен!"
        :description="`Ваш заказ #${orderId} скоро будет передан курьерской доставке`"
        image-url="/order-success-icon.png"
      />
    </div>

    <div v-else>
      <CartItemList />

      <div class="flex flex-col gap-2 mt-7">
        <div class="flex gap-2">
          <span>Итого:</span>
          <div class="flex-1 border-b border-dashed border-slate-100"></div>
          <b>{{ totalPrice }} ₽</b>
        </div>

        <div class="flex gap-2">
          <span>Налог 5%:</span>
          <div class="flex-1 border-b border-dashed border-slate-100"></div>
          <b>{{ vatPrice }} ₽</b>
        </div>

        <button
          class="mt-4 bg-lime-500 w-full rounded-xl py-3 text-white disabled:bg-slate-300 hover:bg-lime-600 active:bg-lime-700 cursor-pointer transition"
          :disabled="buttonDisabled"
          @click="createOrder"
        >
          Оформить заказ
        </button>
      </div>
    </div>
  </div>
</template>
