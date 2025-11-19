import MainLayout from '@/layouts/MainLayout.vue'
import { useRoute } from 'vue-router'

const router = {
  path: '/pokemons/:name',
  name: 'Pokemon Item',
  meta: {
    title: 'Pokemon Page',
    layout: MainLayout,
  },
  component: () => import('@/modules/pokemon_item/views/PokemonItemView.vue'),
}

export default router
