<script setup lang="ts">
import { computed } from 'vue'
import { useTooltipStore } from '@/stores/tooltip.store'
import type { InventoryItem } from '@/types/inventory.types'

const { item, now } = defineProps<{
  item: InventoryItem
  now: number
}>()

const tooltip = useTooltipStore()

const cooldownSecondsLeft = computed(() =>
  item.cooldownEndsAt ? Math.ceil((item.cooldownEndsAt - now) / 1000) : 0,
)
</script>

<template>
  <div
    class="inventory-item"
    :class="`inventory-item_type_${item.type}`"
    @mouseenter="tooltip.show(item.name, $event)"
    @mousemove="tooltip.move"
    @mouseleave="tooltip.hide"
  >
    <img :src="item.imageUrl" :alt="item.name" draggable="false" class="inventory-item__image" />
    <span v-if="item.charges" class="inventory-item__charges">
      {{ item.charges }}/{{ item.maxCharges }}
    </span>
    <span v-if="item.count" class="inventory-item__count">x{{ item.count }}</span>
    <div v-if="cooldownSecondsLeft > 0" class="inventory-item__cooldown">
      <img
        src="@/assets/icons/timer.svg"
        alt=""
        draggable="false"
        class="inventory-item__cooldown-icon"
      />
      {{ cooldownSecondsLeft }}s
    </div>
  </div>
</template>

<style scoped lang="scss">
.inventory-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: radial-gradient(circle, var(--glow-color, transparent), transparent 77%);
  container-type: inline-size;
  cursor: default;

  &_type_weapon {
    --glow-color: var(--color-purple);
  }

  &_type_armor {
    --glow-color: var(--color-blue);
  }

  &__image {
    max-width: 85%;
    max-height: 85%;
  }

  &__charges {
    position: absolute;
    top: 0;
    left: 0;
    width: 66%;
    height: 43%;
    padding: 5%;
    background-image: linear-gradient(to bottom right, rgb(6 6 6 / 65%) 50%, transparent 50%);
    font-size: 18cqi;
    line-height: 1;
  }

  &__count {
    position: absolute;
    right: 3%;
    bottom: 2%;
    font-size: 18cqi;
    line-height: 1;
  }

  &__cooldown {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: 3%;
    align-items: center;
    justify-content: center;
    border-radius: 5px;
    background-color: rgb(0 0 0 / 50%);
    font-size: 21cqi;
    font-weight: 900;
    line-height: 1;
  }

  &__cooldown-icon {
    width: 30%;
  }
}
</style>
