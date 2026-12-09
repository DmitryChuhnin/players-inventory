import '@/assets/main.scss'

import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'

const { worker } = await import('@/mocks/browser')
await worker.start({ onUnhandledFrame: 'bypass' })

createApp(App).use(createPinia()).use(router).mount('#app')
