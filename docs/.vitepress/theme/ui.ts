import { ref } from 'vue'

export const searchOpen = ref(false)

export const openSearch = () => {
  searchOpen.value = true
}

export const closeSearch = () => {
  searchOpen.value = false
}

export const toggleSearch = () => {
  searchOpen.value = !searchOpen.value
}
