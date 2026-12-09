import axeIcon from '@/mocks/icons/axe.svg'
import bootsIcon from '@/mocks/icons/boots.svg'
import bowIcon from '@/mocks/icons/bow.svg'
import chestplateIcon from '@/mocks/icons/chestplate.svg'
import goldCoinsIcon from '@/mocks/icons/gold-coins.svg'
import healthPotionIcon from '@/mocks/icons/health-potion.svg'
import helmetIcon from '@/mocks/icons/helmet.svg'
import manaPotionIcon from '@/mocks/icons/mana-potion.svg'
import rubyIcon from '@/mocks/icons/ruby.svg'
import scrollIcon from '@/mocks/icons/scroll.svg'
import shieldIcon from '@/mocks/icons/shield.svg'
import staffIcon from '@/mocks/icons/staff.svg'
import swordIcon from '@/mocks/icons/sword.svg'
import type { ItemType } from '@/types/inventory.types'

export interface ItemTemplate {
  name: string
  type: ItemType
  icon: string
  maxCount?: number
  maxCharges?: number
  maxCooldownSeconds?: number
}

export const ITEM_CATALOG: ItemTemplate[] = [
  { name: 'Knight Sword', type: 'weapon', icon: swordIcon },
  { name: 'Battle Axe', type: 'weapon', icon: axeIcon },
  { name: 'Hunter Bow', type: 'weapon', icon: bowIcon },
  { name: 'Staff of Embers', type: 'weapon', icon: staffIcon, maxCharges: 5 },
  { name: 'Iron Helm', type: 'armor', icon: helmetIcon },
  { name: 'Steel Cuirass', type: 'armor', icon: chestplateIcon },
  { name: 'Guardian Shield', type: 'armor', icon: shieldIcon },
  { name: 'Leather Boots', type: 'armor', icon: bootsIcon },
  {
    name: 'Health Potion',
    type: 'misc',
    icon: healthPotionIcon,
    maxCount: 20,
    maxCooldownSeconds: 30,
  },
  { name: 'Mana Potion', type: 'misc', icon: manaPotionIcon, maxCount: 20, maxCooldownSeconds: 30 },
  {
    name: 'Scroll of Recall',
    type: 'misc',
    icon: scrollIcon,
    maxCount: 5,
    maxCooldownSeconds: 120,
  },
  { name: 'Ruby', type: 'misc', icon: rubyIcon, maxCount: 10 },
  { name: 'Gold Coins', type: 'misc', icon: goldCoinsIcon, maxCount: 999 },
]
