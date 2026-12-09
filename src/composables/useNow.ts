import { onUnmounted, ref } from 'vue'

export function useNow() {
  const now = ref(Date.now())

  const timer = setInterval(() => {
    now.value = Date.now()
  }, 1000)

  onUnmounted(() => clearInterval(timer))

  return now
}
