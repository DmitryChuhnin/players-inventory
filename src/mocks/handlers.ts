import { http, HttpResponse } from 'msw/http'
import { delay } from 'msw/utils/delay'
import { INVENTORY_API_URL } from '@/constants/inventory.constants'
import { generateInventory } from '@/mocks/generateInventory'
import type { InventoryItem, InventoryTab } from '@/types/inventory.types'

export const handlers = [
  http.get(INVENTORY_API_URL, async ({ request }) => {
    const inventoryCase = new URL(request.url).searchParams.get('case')
    const itemsByTab: Record<InventoryTab, InventoryItem[]> = {
      backpack: generateInventory(inventoryCase),
      nexus: generateInventory(inventoryCase),
    }

    await delay()
    return HttpResponse.json(itemsByTab)
  }),
]
