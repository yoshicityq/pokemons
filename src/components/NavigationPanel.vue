<template>
  <header class="topbar">
    <router-link to="/" class="topbar__logo">
      <figure>
        <img class="topbar__logo-icon" src="@/assets/icons/mini/PokedomIcon.png" alt="" />
      </figure>
    </router-link>

    <section class="topbar__navigation">
      <form class="topbar__navigation-input">
        <MyInput
          :left-icon="SearchIcon"
          :model-value="inputValue"
          @update:model-value="(value) => (inputValue = value)"
          :placeholder="$t('placeholders.search')"
        />
        <PokemonList
          :input-value="inputValue"
          :pokemons-arr="pokemonsArr"
          :loading="loading"
          @update:input-value="updateInput(value)"
          @update:pokemons-arr="updateList(value)"
        />
      </form>

      <nav class="topbar__navigation-menu">
        <ul class="topbar__navigation-menu_buttons">
          <li>
            <router-link to="/pokemons">
              <MyButton>{{ $t('buttons.about_pokemons') }}</MyButton>
            </router-link>
          </li>
          <li>
            <router-link to="/pokemons_table">
              <MyButton>{{ $t('buttons.pokemon_table') }}</MyButton>
            </router-link>
          </li>
        </ul>
      </nav>

      <div class="topbar__navigation-options">
        <MyThemeSwitcher v-model="theme" :object="themeIcon" />
        <MySelect v-model="localeHandle" :options="selectOptions" />
      </div>

      <!-- burger button visible on small screens -->
      <button
        class="topbar__burger"
        type="button"
        aria-label="Open menu"
        :aria-expanded="settingsStore.isBurgerOpen"
        @click="settingsStore.toggleBurger"
      >
        <span class="burger__line" />
        <span class="burger__line" />
        <span class="burger__line" />
      </button>
    </section>

    <aside class="topbar__navigation-profile_buttons">
      <router-link to="/auth">
        <MyButton> {{ $t('buttons.sign_in') }} </MyButton>
      </router-link>
      <router-link to="/registration">
        <MyButton>{{ $t('buttons.sign_up') }}</MyButton>
      </router-link>
    </aside>

    <!-- mobile menu (slides from right) -->
    <div
      class="mobile-menu-backdrop"
      v-if="settingsStore.isBurgerOpen"
      @click.self="settingsStore.toggleBurger"
    >
      <div class="mobile-menu" role="menu">
        <button class="mobile-close" @click="settingsStore.toggleBurger" aria-label="Close menu">
          ✕
        </button>

        <nav class="mobile-menu__nav">
          <ul>
            <li>
              <router-link @click.native="settingsStore.toggleBurger" to="/pokemons">
                {{ $t('buttons.about_pokemons') }}
              </router-link>
            </li>
            <li>
              <router-link @click.native="settingsStore.toggleBurger" to="/pokemons_table">
                {{ $t('buttons.pokemon_table') }}
              </router-link>
            </li>
          </ul>
        </nav>

        <div class="mobile-menu__options">
          <MyThemeSwitcher v-model="theme" :object="themeIcon" />
          <MySelect v-model="localeHandle" :options="selectOptions" />
        </div>

        <div class="mobile-menu__profile">
          <router-link @click.native="settingsStore.toggleBurger" to="/auth">
            <MyButton> {{ $t('buttons.sign_in') }} </MyButton>
          </router-link>
          <router-link @click.native="settingsStore.toggleBurger" to="/registration">
            <MyButton>{{ $t('buttons.sign_up') }}</MyButton>
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import MyButton from './UI/MyButton.vue'
import MyInput from './UI/MyInput.vue'
import SearchIcon from '@/assets/icons/SearchIcon.vue'
import PokemonList from './PokemonList.vue'
import { useI18n } from 'vue-i18n'
import MySelect from './UI/MySelect.vue'
import RuIcon from '@/assets/icons/RuIcon.vue'
import EnIcon from '@/assets/icons/EnIcon.vue'
import { useSettingsStore } from '@/stores/settings'
import SunIcon from '@/assets/icons/SunIcon.vue'
import MoonIcon from '@/assets/icons/MoonIcon.vue'
import MyThemeSwitcher from './UI/MyThemeSwitcher.vue'

const inputValue = ref()
const pokemonsArr = ref([])
const router = useRouter()
const loading = ref(false)
async function fetchMatch(value) {
  if (!value) {
    pokemonsArr.value = []
    return
  }
  try {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=200&offset=0')
    const data = await response.json()
    pokemonsArr.value = data.results.filter((pokemon) =>
      pokemon.name.startsWith(value.toLowerCase()),
    )
  } catch (error) {
    console.error('Error fetching pokemons:', error)
  } finally {
    loading.value = false
  }
}
const localeHandle = computed({
  get() {
    return locale.value
  },
  set(val) {
    locale.value = val
  },
})
const selectOptions = [
  {
    title: 'Ru',
    value: 'ru',
    icon: RuIcon,
  },
  {
    title: 'En',
    value: 'en',
    icon: EnIcon,
  },
]
const { locale } = useI18n()
const settingsStore = useSettingsStore()
const theme = computed({
  get() {
    return settingsStore.isLightTheme
  },
  set(val) {
    settingsStore.isLightTheme = val
  },
})
const themeIcon = {
  lightIcon: SunIcon,
  darkIcon: MoonIcon,
}
const updateInput = (value) => {
  inputValue.value = value
}
const updateList = (value) => {
  pokemonsArr.value = value
}

function debounce(targetFn, timeoutMs) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      targetFn(...args)
    }, timeoutMs)
  }
}
const debouncedFetchMatch = debounce(async (newVal) => {
  await fetchMatch(newVal)
}, 1000)

watch(
  () => inputValue.value,
  (newValue) => {
    loading.value = true
    console.log('Input value changed:', newValue)
    debouncedFetchMatch(newValue)
  },
)

watch(
  () => router.currentRoute.value.fullPath,
  () => {
    settingsStore.isBurgerOpen = false
  },
)
</script>

<style scoped lang="scss">
.topbar {
  display: flex;
  height: 65px;
  width: 100%;
  background-color: var(--background-nav);
  align-items: center;
  &__logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc((100% - 75%) / 2);
    &-icon {
      height: 65px;
    }
  }
}

.topbar__navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  width: 75%;
  height: 100%;
  &-input {
    position: relative;
  }
  &-select {
    height: 40px;
    width: 60px;
  }
  &-menu {
    height: 100%;

    &_buttons {
      display: flex;
      gap: 15px;
      height: 100%;
      list-style: none;
    }
  }
  &-profile_buttons {
    display: flex;
    flex-direction: column;
    width: calc((100% - 75%) / 2);
    padding: 0 10px;
    gap: 5px;
    align-items: center;
  }
  &-options {
    display: flex;
    gap: 5px;
    align-items: center;
    margin-right: 20px;
  }
}

/* Burger button - hidden on desktop */
.topbar__burger {
  display: none;
  background: transparent;
  border: none;
  padding: 8px;
  margin-left: 8px;
  cursor: pointer;
  .burger__line {
    display: block;
    width: 22px;
    height: 2px;
    background: var(--background-burger);
    margin: 4px 0;
    border-radius: 2px;
  }
}

/* Mobile menu backdrop + panel */
.mobile-menu-backdrop {
  position: fixed;
  inset: 65px 0 0 0; /* below topbar */
  z-index: 60;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  justify-content: flex-end;
}

.mobile-menu {
  width: 280px;
  max-width: 80%;
  height: calc(100vh - 65px);
  background: var(--background-secondary);
  padding: 18px;
  box-shadow: -4px 0 18px rgba(0, 0, 0, 0.4);
  overflow-y: auto;
  transform: translateX(0);
  transition: transform 0.25s ease;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.mobile-close {
  align-self: flex-end;
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  color: var(--text-main);
}
.mobile-menu__nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mobile-menu__nav a {
  color: var(--text-main);
  text-decoration: none;
  padding: 10px;
  border-radius: 6px;
  background: transparent;
}
.mobile-menu__options {
  display: flex;
  gap: 8px;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid var(--border-menu);
}
.mobile-menu__profile {
  display: flex;
  gap: 8px;
  flex-direction: column;
  padding-top: 8px;
  border-top: 1px solid var(--border-menu);
}

/* Responsive behaviour */
@media (max-width: 900px) {
  .topbar__navigation {
    width: calc(100% - 65px); /* leave space for logo and profile column */
  }

  /* Hide desktop-only parts */
  .topbar__navigation-menu,
  .topbar__navigation-profile_buttons,
  .topbar__navigation-options {
    display: none;
  }

  /* show burger */
  .topbar__burger {
    display: block;
  }

  /* logo width adjustments */
  .topbar__logo {
    &-icon {
      height: 52px;
    }
    margin-right: 10px;
  }
}
</style>
