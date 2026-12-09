export type ItemType = 'weapon' | 'armor' | 'misc'

export type ItemFilter = ItemType | 'all'

export interface InventoryItem {
  id: number
  name: string
  type: ItemType
  imageUrl: string
  count?: number
  charges?: number
  maxCharges?: number
  cooldownEndsAt?: number
}
