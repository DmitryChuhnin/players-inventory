import { ITEM_CATALOG, type ItemTemplate } from '@/mocks/itemCatalog'
import type { InventoryItem } from '@/types/inventory.types'

const ITEMS_PER_SCENARIO = {
  regular: 24,
  almostEmpty: 4,
  overflow: 52,
}

const ACTIVE_COOLDOWN_CHANCE = 0.4

let nextItemId = 1

export function generateInventory(inventoryCase: string | null): InventoryItem[] {
  return Array.from({ length: getItemsAmount(inventoryCase) }, () =>
    createItem(pickRandom(ITEM_CATALOG)),
  )
}

function getItemsAmount(inventoryCase: string | null) {
  if (inventoryCase === '2') return ITEMS_PER_SCENARIO.almostEmpty
  if (inventoryCase === '3') return ITEMS_PER_SCENARIO.overflow
  return ITEMS_PER_SCENARIO.regular
}

function createItem(template: ItemTemplate): InventoryItem {
  const { name, type, icon, maxCount, maxCharges, maxCooldownSeconds } = template
  const isOnCooldown = maxCooldownSeconds !== undefined && Math.random() < ACTIVE_COOLDOWN_CHANCE

  return {
    id: nextItemId++,
    name,
    type,
    imageUrl: icon,
    count: maxCount ? randomInt(2, maxCount) : undefined,
    charges: maxCharges ? randomInt(1, maxCharges) : undefined,
    maxCharges,
    cooldownEndsAt: isOnCooldown ? Date.now() + randomInt(5, maxCooldownSeconds) * 1000 : undefined,
  }
}

function randomInt(min: number, max: number) {
  return min + Math.floor(Math.random() * (max - min + 1))
}

function pickRandom<T>(list: T[]) {
  return list[randomInt(0, list.length - 1)]!
}
