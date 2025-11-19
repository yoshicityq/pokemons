<template>
  <div :class="theme" class="app">
    <component :is="layout">
      <div class="page">
        <router-view />
      </div>
    </component>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSettingsStore } from './stores/settings'
const settingsStore = useSettingsStore()
const theme = computed(() => {
  return settingsStore.isLightTheme ? 'light-theme' : 'dark-theme'
})
const route = useRoute()
const layout = computed(() => route.meta.layout)
</script>

<style scoped lang="scss">
.app {
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  background-color: var(--background-main);
  background-image: url('@/assets/images/background.png');
}
.page {
  display: flex;
  width: 100%;
  justify-content: center;
}
</style>
