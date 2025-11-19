import MainLayout from '@/layouts/MainLayout.vue'

const router = {
  path: '/pokemons',
  name: 'Pokemon Info',
  meta: {
    title: 'browser_tabs.pokemons_info',
    layout: MainLayout,
  },
  component: () => import('@/modules/pokemon_info/views/PokemonsInfo.vue'),
}

export default router
