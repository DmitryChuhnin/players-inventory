import { defineStore } from 'pinia'

export const useTooltipStore = defineStore('tooltip', {
  state: () => ({
    text: '',
    x: 0,
    y: 0,
  }),
  actions: {
    show(text: string, event: MouseEvent) {
      this.text = text
      this.move(event)
    },
    move(event: MouseEvent) {
      this.x = event.clientX
      this.y = event.clientY
    },
    hide() {
      this.text = ''
    },
  },
})
