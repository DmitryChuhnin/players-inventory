import { defineStore } from 'pinia'
import { INVENTORY_API_URL } from '@/constants/inventory.constants'
import type { InventoryItem } from '@/types/inventory.types'

export const useInventoryStore = defineStore('inventory', {
  state: () => ({
    items: [] as InventoryItem[],
  }),
  actions: {
    async fetchItems(inventoryCase?: string) {
      const url = inventoryCase
        ? `${INVENTORY_API_URL}?case=${encodeURIComponent(inventoryCase)}`
        : INVENTORY_API_URL

      try {
        const response = await fetch(url)
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const { inventory } = await response.json()
        if (!Array.isArray(inventory)) {
          throw new Error('Response has no inventory list')
        }

        this.items = inventory
      } catch (error) {
        console.error('Failed to fetch inventory:', error)
      }
    },
  },
})
