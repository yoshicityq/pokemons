<template>
  <main
    class="card__content"
    :class="[`color_${pokemon.type[0]}_border`, theme ? `background_gold` : `background_ghost`]"
  >
    <header class="card__content-header" :class="`color_${pokemon.type[0]}_border`">
      {{ pokemon.id }}
    </header>
    <figure class="card__content-body" :class="`color_${pokemon.type[0]}_border-bot`">
      <img
        v-show="!imageLoading"
        @load="imageLoading = false"
        :src="pokemon.img"
        class="card__content-body_image"
        :alt="`Изображение покемона ${pokemon.name}`"
      />
      <MyLoader v-show="imageLoading" />
      <figcaption class="card__content-body_name">
        {{ $t(PokemonNameReadable(PokemonNameBackend(pokemon.name))) }}
      </figcaption>
    </figure>
    <footer class="card__content-footer" :class="`color_${pokemon.type[0]}_border-top`">
      <ul class="card__content-footer_types">
        <li>{{ $t(PokemonTypesReadable(PokemonTypesBackend(pokemon.type[0]))) }}</li>
        <li v-if="pokemon.type[1]">
          {{ $t(PokemonTypesReadable(PokemonTypesBackend(pokemon.type[1]))) }}
        </li>
      </ul>
      <dl class="card__content-footer_stats">
        <dd class="card__content-footer_stats-value">
          <HealthIcon />
          <p>{{ pokemon.stats.health }}</p>
        </dd>
        <dd class="card__content-footer_stats-value">
          <SwordIcon />
          <p>{{ pokemon.stats.attack }}</p>
        </dd>
      </dl>
    </footer>
  </main>
</template>

<script setup>
import HealthIcon from '@/assets/icons/HealthIcon.vue'
import SwordIcon from '@/assets/icons/SwordIcon.vue'
import { PokemonNameBackend, PokemonNameReadable } from '@/enums/pokemonNames'
import { PokemonTypesBackend, PokemonTypesReadable } from '@/enums/types'
import { useSettingsStore } from '@/stores/settings'
import { computed, ref } from 'vue'
import MyLoader from '@/components/UI/MyLoader.vue'

const imageLoading = ref(true)
const settingsStore = useSettingsStore()
const theme = computed(() => {
  return settingsStore.isLightTheme
})
const props = defineProps({
  pokemon: {
    type: Object,
    required: true,
  },
})
</script>

<style scoped lang="scss">
.card__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 12px;
  box-shadow: 0px 0px 25px 4px var(--card-shadow);
  color: var(--text-secondary);
  &-header {
    font-size: 16px;
    padding: 5px;
    border-top: none !important;
    border-left: none !important;
    border-bottom-right-radius: 12px;
    align-self: start;
    font-weight: 700;
  }
  &-body {
    display: flex;
    width: 100%;
    flex-direction: column;
    align-items: center;

    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
    gap: 10px;
    padding-bottom: 10px;
    font-size: 18px;
    &_image {
      height: 100%;
      width: 100%;
      max-width: 100px;
      object-fit: cover;
    }
    &_name {
      font-weight: 700;
      font-size: 18px;
      &::first-letter {
        text-transform: uppercase;
      }
    }
  }
  &-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 5px;
    gap: 5px;
    &_types {
      display: flex;
      flex-direction: column;
      border: 2px solid var(--border-types);
      border-radius: 8px;
      font-size: 13px;
      list-style: none;
      li {
        position: relative;
        padding: 2px 5px;
        font-weight: 600;
      }
      li:not(:last-child) {
        border-bottom: 2px solid var(--border-types);
      }
    }
    &_stats {
      display: flex;
      gap: 10px;
      font-size: 13px;
      &-value {
        display: flex;
        flex-direction: column;
        gap: 5px;
        font-weight: 700;
      }
    }
  }
}
@media (max-width: 800px) {
  .card__content {
    &-header {
      font-size: 16px;
      padding: 5px;
    }
    &-body {
      gap: 10px;
      padding-bottom: 10px;
      font-size: 18px;
      &_image {
        height: 100%;
        width: 100%;
        max-width: 80px;
        object-fit: cover;
      }
      &_name {
        font-size: 16px;
      }
    }
    &-footer {
      padding: 5px;
      gap: 5px;
      &_types {
        font-size: 11px;
      }
      &_stats {
        gap: 10px;
        font-size: 13px;
        flex-direction: column;
        &-value {
          flex-direction: row;
          gap: 5px;
          font-weight: 700;
        }
      }
    }
  }
}
</style>
