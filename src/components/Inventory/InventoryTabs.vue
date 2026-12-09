<script setup lang="ts">
import { INVENTORY_TABS } from '@/constants/inventory.constants'
import type { InventoryTab } from '@/types/inventory.types'

const activeTab = defineModel<InventoryTab>({ required: true })

defineEmits<{ close: [] }>()
</script>

<template>
  <div class="inventory-tabs">
    <button
      v-for="(title, tab) in INVENTORY_TABS"
      :key="tab"
      type="button"
      class="inventory-tabs__tab"
      :class="{ 'inventory-tabs__tab_active': tab === activeTab }"
      @click="activeTab = tab"
    >
      {{ title }}
    </button>
    <button type="button" class="inventory-tabs__close" @click="$emit('close')">
      <img
        src="@/assets/icons/x.svg"
        alt="Close"
        draggable="false"
        class="inventory-tabs__close-icon"
      />
    </button>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/media';

.inventory-tabs {
  display: flex;
  height: 59px;

  &__tab {
    flex-grow: 1;
    border: 1px solid var(--color-black);
    background-color: var(--color-gray-700);
    color: rgb(255 255 255 / 47%);
    font-family: 'Work Sans', sans-serif;
    font-size: 24px;
    font-weight: 900;
    text-transform: uppercase;
    cursor: pointer;

    &_active {
      background-color: var(--color-gray-800);
      color: var(--color-white);
    }

    &:hover {
      background-color: var(--color-gray-900);
      color: rgb(255 255 255 / 80%);
    }
  }

  &__close {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    border: 1px solid var(--color-black);
    background-color: var(--color-gray-800);
    cursor: pointer;

    &:hover {
      background-color: var(--color-red);
    }
  }

  &__close-icon {
    width: 24px;
    height: 24px;
  }
}

@include media.mobile {
  .inventory-tabs {
    height: 39px;

    &__tab {
      font-size: 16px;
    }

    &__close-icon {
      width: 16px;
      height: 16px;
    }
  }
}
</style>
