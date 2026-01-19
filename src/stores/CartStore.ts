import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

import { SneakerItem } from '@/types'

export const useCartStore = defineStore('cart', () => {
  const cart = ref<SneakerItem[]>([])
  const isDrawerOpen = ref(false)

  const loadCartFromStorage = () => {
    const localCart = localStorage.getItem('cart')
    if (localCart) {
      cart.value = JSON.parse(localCart) as SneakerItem[]
    }
  }

  watch(
    cart,
    (newCart) => {
      localStorage.setItem('cart', JSON.stringify(newCart))
    },
    { deep: true },
  )

  loadCartFromStorage()

  const totalPrice = computed(() => cart.value.reduce((acc, item) => acc + item.price, 0))
  const vatPrice = computed(() => Math.round((totalPrice.value * 5) / 100))

  const openDrawer = () => {
    isDrawerOpen.value = true
  }

  const closeDrawer = () => {
    isDrawerOpen.value = false
  }

  const addToCart = (item: SneakerItem) => {
    cart.value.push(item)
    item.isAdded = true
  }

  const removeFromCart = (item: SneakerItem) => {
    const index = cart.value.findIndex((cartItem) => cartItem.id === item.id)
    if (index !== -1) {
      cart.value.splice(index, 1)
      item.isAdded = false
    }
  }

  const onClickAddPlus = (item: SneakerItem) => {
    if (!item.isAdded) {
      addToCart(item)
    } else {
      removeFromCart(item)
    }
  }

  const clearCart = () => {
    cart.value = []
  }

  return {
    cart,
    isDrawerOpen,
    totalPrice,
    vatPrice,
    openDrawer,
    closeDrawer,
    addToCart,
    removeFromCart,
    onClickAddPlus,
    clearCart,
  }
})
