<template>
  <main class="page">
    <section
      class="section-promo"
      style="
        background-image: url(https://wallpapers.com/images/hd/pokemon-battle-background-j620nq8sjlscuhox.jpg);
      "
    >
      <p class="section-promo__content">
        <strong class="section-promo__content_header">{{ $t('titles.promo') }}</strong>
      </p>
    </section>

    <section class="section-history">
      <header class="section-history__header">
        <h2>{{ $t('titles.history') }}</h2>
      </header>
      <p class="section-history__body">
        {{ $t('text.history') }}
      </p>
    </section>

    <section class="section-franchise">
      <header class="section-franchise__header">
        <h2>{{ $t('titles.franchise') }}</h2>
      </header>
      <div class="section-franchise__body">
        <article
          class="card"
          style="
            background-image: url(https://m.media-amazon.com/images/M/MV5BYTJkNDRhMzAtMzVmOS00ZTE2LTllNzAtOTRiN2M2ZTA4OTI0XkEyXkFqcGc@._V1_.jpg);
          "
        >
          <div class="card__content">
            <h3 class="card__content_header">{{ $t('titles.video_games') }}</h3>
            <p class="card__content_body">
              {{ $t('text.video_games') }}
            </p>
          </div>
        </article>
        <article
          class="card"
          style="
            background-image: url(https://m.media-amazon.com/images/M/MV5BMzE0ZDU1MzQtNTNlYS00YjNlLWE2ODktZmFmNDYzMTBlZTBmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg);
          "
        >
          <div class="card__content">
            <h3 class="card__content_header">{{ $t('titles.anime') }}</h3>
            <p class="card__content_body">
              {{ $t('text.anime') }}
            </p>
          </div>
        </article>
        <article
          class="card"
          style="
            background-image: url(https://cdn.prod.website-files.com/5e8231a469a7f538c7e0e850/5f418609a15450b58faeba68_Pokemon-card-library.png);
          "
        >
          <div class="card__content">
            <h3 class="card__content_header">{{ $t('titles.card_game') }}</h3>
            <p class="card__content_body">
              {{ $t('text.card_games') }}
            </p>
          </div>
        </article>
        <article
          class="card"
          style="
            background-image: url(https://upload.wikimedia.org/wikipedia/ru/thumb/6/67/Pokemon_Special.jpg/330px-Pokemon_Special.jpg);
          "
        >
          <div class="card__content">
            <h3 class="card__content_header">{{ $t('titles.manga') }}</h3>
            <p class="card__content_body">
              {{ $t('text.manga') }}
            </p>
          </div>
        </article>
      </div>
    </section>
    <section
      class="section-pick"
      style="background-image: url(https://www.hdwallpapers.in/download/pokemon_4k_hd-HD.jpg)"
    >
      <article class="section-pick__content">
        <header
          class="section-pick__content-header section-pick__content-header--hidden"
          ref="observer"
        >
          <strong class="section-pick__content-header_text1">{{ $t('titles.pick_1') }} </strong>
          <strong class="section-pick__content-header_text2">{{ $t('titles.pick_2') }}</strong>
        </header>
        <div class="section-pick__content-separator"></div>
        <p class="section-pick__content-body">
          {{ $t('text.pick') }}
        </p>
      </article>
    </section>
    <section class="section-table">
      <router-link to="/pokemons_table" class="section-table__button">{{
        $t('buttons.all_pokemons')
      }}</router-link>
      <div class="section-table__body">
        <div v-for="(row, id) in [arr1, arr2, arr3, arr4]" class="section-table__line">
          <router-link
            :to="`/pokemons/${pokemon.name}`"
            class="pokemon"
            v-for="pokemon in row"
            :key="Math.random() * 1000000"
          >
            <figure>
              <img :src="pokemon.img" class="pokemon_image" :key="id" />
              <figcaption class="pokemon_name">{{ pokemon.name }}</figcaption>
            </figure>
          </router-link>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { usePokemonsStore } from '@/stores/pokemons'
import { computed, onMounted, ref, useTemplateRef } from 'vue'

const pokemonsStore = usePokemonsStore()

const arr1 = computed(() => pokemonsStore.sortedPokemonsList.slice(0, 20))
const arr2 = computed(() => pokemonsStore.sortedPokemonsList.slice(20, 40))
const arr3 = computed(() => pokemonsStore.sortedPokemonsList.slice(40, 60))
const arr4 = computed(() => pokemonsStore.sortedPokemonsList.slice(60, 80))

const observerDiv = useTemplateRef('observer')
onMounted(async () => {
  await pokemonsStore.loadList(80, 0)
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-pick__content-header--visible')
          entry.target.classList.remove('section-pick__content-header--hidden')
        } else {
          entry.target.classList.remove('section-pick__content-header--visible')
          entry.target.classList.add('section-pick__content-header--hidden')
        }
      })
    },
    {
      threshold: 0.3, // процент видимости блока, при котором сработает
    },
  )
  observer.observe(observerDiv.value)
})
</script>

<style scoped lang="scss">
.page {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  background-color: var(--background-view);
  padding-bottom: 20px;
  box-sizing: border-box;
  gap: 20px;
}

.section-promo {
  width: 100%;
  height: 500px;
  display: flex;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.4) !important;
  background-blend-mode: darken;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;

  &__content {
    width: 70%;
    display: flex;
    align-items: center;
    &_header {
      color: white;
      font-size: 60px;
      font-weight: 700;
      text-shadow: 1px 2px 3px #282828;
      text-transform: uppercase;
    }
  }
}

.section-history {
  display: flex;
  flex-direction: column;
  width: 75%;
  gap: 5px;
  &__header {
    font-size: 30px;
    font-weight: 700;
    color: white;
    text-transform: uppercase;
    text-shadow: 1px 2px 3px #282828;
    align-self: center;
  }
  &__body {
    font-size: 23px;
    color: var(--text-main);
    letter-spacing: 1px;
    text-align: center;
  }
}

.section-franchise {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px 0;
  &__header {
    font-weight: 700;
    text-shadow: 1px 2px 3px #282828;
    text-transform: uppercase;
    color: white;
    font-size: 30px;
    align-self: center;
  }
  &__body {
    display: flex;
    gap: 10px;
    margin-top: 10px;
  }
}
.card {
  display: flex;
  flex-direction: column;
  width: 300px;
  height: 200px;
  color: white;
  position: relative;
  box-sizing: border-box;
  box-shadow: 0px 0px 10px #000;
  overflow-y: hidden;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  padding: 5px;
  &__content {
    display: flex;
    flex-direction: column;
    position: relative;
    bottom: -90%;
    transition: all 0.5s ease;
    &_header {
      font-size: 18px;
      color: #ffffff;
      text-shadow: 1px 2px 3px #000000;
    }
    &_body {
      opacity: 0;
      transition: all 0.5s ease;
      font-size: 16px;
      text-shadow: 1px 2px 3px #000000;
    }
  }

  &:hover {
    background-color: rgba(0, 0, 0, 0.4);
    background-blend-mode: darken;
    transform: scale(1.02);
  }
  &:hover &__content {
    bottom: 0;
  }
  &:hover &__content_header {
    top: 0;
  }
  &:hover &__content_body {
    opacity: 1;
    bottom: 0;
  }
}

.section-pick {
  width: 100%;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.4);
  background-blend-mode: darken;
  display: flex;
  justify-content: center;
  box-shadow: 0px 0px 23px 41px rgba(34, 60, 80, 0.31);
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  &__content {
    display: flex;
    flex-direction: column;
    align-self: flex-end;
    align-items: center;
    gap: 10px;
    padding: 10px 0;
    &-header {
      display: flex;
      flex-direction: column;
      gap: 5px;
      align-items: center;
      text-transform: uppercase;
      font-weight: 700;
      opacity: 0;
      transform: translateY(50px);
      transition: all 0.8s ease-out;
      color: #ede5d9d4;
      &--visible {
        opacity: 1;
        transform: translateY(0);
      }
      &--hidden {
        opacity: 0;
        transform: translateY(50px);
      }
      &_text1 {
        font-size: 50px;
      }
      &_text2 {
        font-size: 70px;
      }
    }
    &-separator {
      width: 300px;
      border: 1px solid red;
      border-radius: 12px;
    }
    &-body {
      display: flex;
      flex-direction: column;
      text-align: center;
      width: 1000px;
      font-size: 30px;
      color: #ede5d9d4;
    }
  }
}

.section-table {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  overflow-x: hidden;
  width: 100vw;
  padding: 0 20px 20px 20px;
  &__button {
    border: 2px solid black;
    padding: 10px;
    border-radius: 10px;
    color: white;
    font-size: 20px;
    text-transform: uppercase;
    margin-bottom: 20px;
    margin-top: 20px;
    z-index: 3;
    transition: 0.5s;
    &:hover {
      transform: translateY(-10px);
      border-color: orangered;
    }
  }
  &__line {
    display: flex;
    gap: 5px;
  }
  &__body {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
}

.section-table__line:has(.pokemon:hover) {
  position: relative;
  z-index: 99;
}

.pokemon {
  border: 1px solid black;

  background: var(--info-page_gradient);
  min-width: 220px;
  height: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
  transition: 0.3s;
  cursor: pointer;
  &_image {
    max-width: 150px;
    height: auto;
  }
  &_name {
    position: absolute;
    bottom: -100%;
    left: 0;
    color: white;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: 0.3s;
    padding: 0 5px;
  }
  &:hover {
    transform: scale(1.3);
    z-index: 2;
  }
  &:hover &_name {
    bottom: 0;
  }
}

.section-table__line:nth-child(even) {
  animation: cicleToTheLeft 25s linear infinite;
}
.section-table__line:nth-child(odd) {
  animation: cicleToTheRight 25s linear infinite;
}

@keyframes cicleToTheLeft {
  0% {
    transform: translateX(15%);
  }
  100% {
    transform: translateX(0);
  }
}

@keyframes cicleToTheRight {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(15%);
  }
}

@media (max-width: 1100px) {
  .section-promo {
    width: 100%;
    height: 400px;
    &__content {
      &_header {
        font-size: 40px;
      }
    }
  }
  .section-history {
    &__header {
      font-size: 25px;
    }
    &__body {
      font-size: 20px;
    }
  }
  .section-franchise {
    &__header {
      font-size: 25px;
    }
    &__body {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-top: 10px;
    }
  }
  .section-pick {
    height: 80vh;
    &__content {
      &-header {
        &_text1 {
          font-size: 40px;
        }
        &_text2 {
          font-size: 60px;
        }
      }
      &-body {
        font-size: 25px;
      }
    }
  }
}
@media (max-width: 800px) {
  .section-promo {
    height: 350px;
    &__content {
      &_header {
        font-size: 30px;
      }
    }
  }
  .section-history {
    &__header {
      font-size: 25px;
    }
    &__body {
      font-size: 20px;
    }
  }
  .section-franchise {
    &__header {
      font-size: 25px;
    }
    &__body {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      margin-top: 10px;
    }
  }
  .section-pick {
    height: 65vh;

    &__content {
      &-header {
        &_text1 {
          font-size: 40px;
        }
        &_text2 {
          font-size: 60px;
        }
      }
      &-body {
        width: 90%;
        font-size: 23px;
      }
    }
  }
  .pokemon {
    min-width: 200px;
    height: 110px;
    &_image {
      max-width: 130px;
      height: auto;
    }
  }
}
@media (max-width: 500px) {
  .section-promo {
    width: 100%;
    height: 300px;
    &__content {
      &_header {
        font-size: 23px;
      }
    }
  }
  .section-history {
    &__header {
      font-size: 16px;
    }
    &__body {
      font-size: 13px;
    }
  }
  .section-franchise {
    &__header {
      font-size: 16px;
    }
    &__body {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
  }
  .section-pick {
    height: 60vh;
    &__content {
      &-header {
        &_text1 {
          font-size: 30px;
        }
        &_text2 {
          font-size: 40px;
        }
      }
      &-body {
        font-size: 18px;
      }
    }
  }
  .pokemon {
    min-width: 180px;
    height: 90px;
    &_image {
      max-width: 110px;
      height: auto;
    }
  }
}
</style>
