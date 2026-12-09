<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import InventoryPanel from '@/components/Inventory/InventoryPanel.vue'
import { useInventoryStore } from '@/stores/inventory.store'

const route = useRoute()
const inventoryStore = useInventoryStore()

const inventoryCase = computed(() => {
  const value = route.query.case
  return typeof value === 'string' ? value : undefined
})

watch(inventoryCase, (value) => inventoryStore.fetchItems(value), { immediate: true })
</script>

<template>
  <main class="inventory-view">
    <InventoryPanel />
  </main>
</template>

<style scoped lang="scss">
.inventory-view {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 100%;
}
</style>
