<template>
  <svg
    :class="active ? 'rotate' : ''"
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    style="transition: 0.3s"
  >
    <path
      d="M5 7.5L10 12.5L15 7.5"
      :stroke="settingsStore.getColor"
      stroke-width="1.66667"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<script setup>
import { useSettingsStore } from '@/stores/settings'
import { computed } from 'vue'

// eslint-disable-next-line no-unused-vars
const props = defineProps({
  active: {
    type: Boolean,
    default: () => false,
  },
})
const settingsStore = useSettingsStore()
// const color = computed(() => (settingsStore.isLightTheme ? 'black' : 'white'))
</script>

<style lang="scss" scoped>
.rotate {
  transform: rotate(180deg);
}
</style>
