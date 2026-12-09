import { http, HttpResponse } from 'msw/http'
import { delay } from 'msw/utils/delay'
import { INVENTORY_API_URL } from '@/constants/inventory.constants'
import { generateInventory } from '@/mocks/generateInventory'

export const handlers = [
  http.get(INVENTORY_API_URL, async ({ request }) => {
    const inventoryCase = new URL(request.url).searchParams.get('case')
    await delay()
    return HttpResponse.json({ inventory: generateInventory(inventoryCase) })
  }),
]
