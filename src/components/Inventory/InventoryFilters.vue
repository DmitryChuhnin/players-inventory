<script setup lang="ts">
import { INVENTORY_FILTERS } from '@/constants/inventory.constants'
import type { ItemFilter } from '@/types/inventory.types'

const activeFilter = defineModel<ItemFilter>({ required: true })
</script>

<template>
  <div class="inventory-filters">
    <button
      v-for="({ title, icon }, filter) in INVENTORY_FILTERS"
      :key="filter"
      type="button"
      class="inventory-filters__button"
      :class="{ 'inventory-filters__button_active': filter === activeFilter }"
      @click="activeFilter = filter"
    >
      <img :src="icon" :alt="title" draggable="false" class="inventory-filters__icon" />
    </button>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/media';

.inventory-filters {
  display: flex;
  flex-direction: column;
  gap: 33px;
  align-items: center;
  width: 64px;
  padding: 16px 0;
  border: 1px solid var(--color-black);
  background-color: var(--color-gray-700);

  &__button {
    width: 42px;
    height: 42px;
    padding: 0;
    border: none;
    background: none;
    opacity: 0.5;
    cursor: pointer;

    &:hover {
      opacity: 0.7;
    }

    &_active,
    &_active:hover {
      opacity: 1;
    }
  }

  &__icon {
    display: block;
    width: 100%;
    height: 100%;
  }
}

@include media.mobile {
  .inventory-filters {
    flex-direction: row;
    gap: 16px;
    justify-content: space-around;
    width: auto;
    padding: 8px 0;

    &__button {
      width: 32px;
      height: 32px;
    }
  }
}
</style>
