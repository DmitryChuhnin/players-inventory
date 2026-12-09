<script setup lang="ts">
import { computed, ref } from 'vue'
import InventoryFilters from '@/components/Inventory/InventoryFilters.vue'
import InventoryItem from '@/components/Inventory/InventoryItem.vue'
import InventoryTabs from '@/components/Inventory/InventoryTabs.vue'
import { useNow } from '@/composables/useNow'
import { INVENTORY_FILTERS, INVENTORY_CELLS_COUNT } from '@/constants/inventory.constants'
import { useInventoryStore } from '@/stores/inventory.store'
import type { InventoryTab, ItemFilter } from '@/types/inventory.types'

const inventoryStore = useInventoryStore()
const now = useNow()
const activeTab = ref<InventoryTab>('backpack')
const activeFilter = ref<ItemFilter>('all')

const tabItems = computed(() => inventoryStore.itemsByTab[activeTab.value])

const visibleItems = computed(() =>
  activeFilter.value === 'all'
    ? tabItems.value
    : tabItems.value.filter((item) => item.type === activeFilter.value),
)

const emptyCellsCount = computed(() =>
  Math.max(0, INVENTORY_CELLS_COUNT - visibleItems.value.length),
)
</script>

<template>
  <section class="inventory-panel">
    <InventoryTabs v-model="activeTab" class="inventory-panel__tabs" />
    <div class="inventory-panel__body">
      <InventoryFilters v-model="activeFilter" class="inventory-panel__filters" />
      <div class="inventory-panel__content">
        <h2 class="inventory-panel__title">{{ INVENTORY_FILTERS[activeFilter].title }}</h2>
        <div class="inventory-panel__grid">
          <InventoryItem
            v-for="item in visibleItems"
            :key="item.id"
            :item="item"
            :now="now"
            class="inventory-panel__cell"
          />
          <div v-for="cell in emptyCellsCount" :key="cell" class="inventory-panel__cell" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '@/assets/media';

.inventory-panel {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 562px;
  max-height: 100%;
  user-select: none;

  &__tabs {
    flex-shrink: 0;
  }

  &__body {
    display: flex;
    min-height: 0;
  }

  &__filters {
    flex-shrink: 0;
  }

  &__content {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    min-width: 0;
    min-height: 0;
    padding: 12px;
    border: 1px solid var(--color-black);
    background-color: var(--color-gray-800);
  }

  &__title {
    margin-bottom: 8px;
    font-family: 'Work Sans', sans-serif;
    font-size: 20px;
    font-weight: 900;
    line-height: 25px;
    text-transform: uppercase;
    cursor: default;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    box-sizing: content-box;
    aspect-ratio: 5 / 8;
    min-height: 0;
    overflow-y: auto;
    border: 1px solid var(--color-gray-600);
    scrollbar-color: var(--color-gray-600) transparent;
    scrollbar-width: thin;
  }

  &__cell {
    aspect-ratio: 1;
    border: 1px solid var(--color-gray-600);
    background-color: var(--color-gray-950);
  }
}

@include media.mobile {
  .inventory-panel {
    &__body {
      flex-direction: column;
    }

    &__content {
      padding: 8px;
    }

    &__title {
      font-size: 16px;
      line-height: 20px;
    }
  }
}
</style>
