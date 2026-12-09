import allIcon from '@/assets/icons/filters/all.svg'
import armorIcon from '@/assets/icons/filters/armor.svg'
import miscIcon from '@/assets/icons/filters/misc.svg'
import weaponIcon from '@/assets/icons/filters/weapon.svg'
import type { InventoryTab, ItemFilter } from '@/types/inventory.types'

export const INVENTORY_API_URL = '/api/inventory'

export const INVENTORY_CELLS_COUNT = 40

export const INVENTORY_TABS: Record<InventoryTab, string> = {
  backpack: 'Backpack',
  nexus: 'Nexus',
}

export const INVENTORY_FILTERS: Record<ItemFilter, { title: string; icon: string }> = {
  all: { title: 'All items', icon: allIcon },
  weapon: { title: 'Weapons', icon: weaponIcon },
  armor: { title: 'Armor', icon: armorIcon },
  misc: { title: 'Misc', icon: miscIcon },
}
