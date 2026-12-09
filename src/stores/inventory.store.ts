import { defineStore } from 'pinia'
import { INVENTORY_API_URL } from '@/constants/inventory.constants'
import type { InventoryItem, InventoryTab } from '@/types/inventory.types'

export const useInventoryStore = defineStore('inventory', {
  state: () => ({
    itemsByTab: { backpack: [], nexus: [] } as Record<InventoryTab, InventoryItem[]>,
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

        const { backpack, nexus } = await response.json()
        if (!Array.isArray(backpack) || !Array.isArray(nexus)) {
          throw new Error('Response has no inventory lists')
        }

        this.itemsByTab = { backpack, nexus }
      } catch (error) {
        console.error('Failed to fetch inventory:', error)
      }
    },
  },
})
