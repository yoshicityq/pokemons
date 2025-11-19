<template>
  <main class="page">
    <header class="page__header">
      <h1 class="page__header-title">{{ $t('titles.pokemon_table') }}</h1>
      <p class="page__header-description">
        {{ $t('text.table_description_1') }}
      </p>
      <p class="page__header-description">
        {{ $t('text.table_description_2') }}
      </p>
    </header>
    <section class="page__body" aria-label="Список покемонов">
      <router-link
        :to="`/pokemons/${pokemon.name}`"
        v-for="pokemon in pokemonsStore.sortedPokemonsList"
        :key="Math.random() * 1000000"
        class="card"
      >
        <PokemonCard :pokemon="pokemon" />
      </router-link>
    </section>
    <div ref="observer"></div>
  </main>
</template>

<script setup>
import PokemonCard from '@/modules/pokemon_table/components/PokemonCard.vue'
import { usePokemonsStore } from '@/stores/pokemons'
import { onMounted, onUnmounted, useTemplateRef } from 'vue'

const pokemonsStore = usePokemonsStore()

const observerDiv = useTemplateRef('observer')
onMounted(() => {
  console.log(observerDiv.value)
  const options = {
    rootMargin: '0px',
    scrollMargin: '0px',
    threshold: 1.0,
  }
  const callback = function (entries) {
    if (entries[0].isIntersecting) {
      pokemonsStore.loadList()
      pokemonsStore.currentPage += 1
    }
  }
  const observer = new IntersectionObserver(callback, options)
  observer.observe(observerDiv.value)
})
onUnmounted(() => {
  pokemonsStore.currentPokemonsList = []
  pokemonsStore.currentPage = 0
})
</script>

<style scoped lang="scss">
.page {
  display: flex;
  flex-direction: column;
  width: 75%;
  align-items: center;
  background-color: var(--background-view);
  &__header {
    display: flex;
    flex-direction: column;
    width: 100%;
    margin-bottom: 20px;
    padding: 20px 20px 10px 20px;
    gap: 5px;
    border-bottom: 2px solid var(--border-other);
    align-items: center;
    &-title {
      font-size: 60px;
      font-weight: 700;
      color: white;
      text-transform: uppercase;
      text-shadow: 1px 2px 3px var(--text-shadow);
    }
    &-description {
      font-size: 24px;
      color: var(--text-main);
      text-align: center;
    }
  }
  &__body {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 20px;
  }
}

.card {
  border: none;
  border-radius: 12px;
  padding: 10px;
  max-width: 200px;
  min-width: 190px;
  text-align: center;
  display: flex;
  flex-direction: column;
  height: auto;
  box-sizing: border-box;
  background-color: var(--background-card);
}

@media (max-width: 1100px) {
  .page {
    &__header {
      &-title {
        font-size: 40px;
      }
      &-description {
        font-size: 20px;
      }
    }
    &__body {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
  }
}
@media (max-width: 800px) {
  .page {
    &__header {
      &-title {
        font-size: 35px;
      }
      &-description {
        font-size: 18px;
      }
    }
    &__body {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
    }
  }
  .card {
    padding: 10px;
    max-width: 160px;
    min-width: 150px;
  }
}
@media (max-width: 650px) {
  .page {
    &__header {
      &-title {
        font-size: 30px;
      }
      &-description {
        font-size: 16px;
      }
    }
    &__body {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
    }
  }
}
@media (max-width: 530px) {
  .page {
    width: 100%;
    &__header {
      &-title {
        font-size: 20px;
      }
      &-description {
        font-size: 13px;
      }
    }
  }
}
</style>
