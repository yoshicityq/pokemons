import MainLayout from '@/layouts/MainLayout.vue'

const router = {
  path: '/pokemons_table',
  name: 'Pokemon Table',
  meta: {
    title: 'browser_tabs.pokemons_table',
    layout: MainLayout,
  },
  component: () => import('@/modules/pokemon_table/views/PokemonsView.vue'),
}

export default router
