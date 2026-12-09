<script setup lang="ts">
import { useTooltipStore } from '@/stores/tooltip.store'

const tooltip = useTooltipStore()
</script>

<template>
  <div
    v-if="tooltip.text"
    class="tooltip"
    :style="{ '--tooltip-x': `${tooltip.x}px`, '--tooltip-y': `${tooltip.y}px` }"
  >
    {{ tooltip.text }}
  </div>
</template>

<style scoped lang="scss">
.tooltip {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1;
  padding: 6px 8px;
  border: 2px solid var(--color-gray-600);
  border-radius: 0 6px 6px 6px;
  background-color: var(--color-gray-950);
  color: var(--color-gray-100);
  font-size: 18px;
  font-weight: 700;
  line-height: 18px;
  white-space: nowrap;
  pointer-events: none;
  transform: translate(calc(var(--tooltip-x) + 10px), calc(var(--tooltip-y) + 20px));
}

@media (hover: none) {
  .tooltip {
    display: none;
  }
}
</style>
