import AuthLayout from '@/layouts/AuthLayout.vue'
import MainLayout from '@/layouts/MainLayout.vue'
import pokemon_info from '@/modules/pokemon_info'
import pokemon_item from '@/modules/pokemon_item'
import pokemon_table from '@/modules/pokemon_table'
import AboutView from '@/views/AboutView.vue'
import { useI18n } from 'vue-i18n'

import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: AboutView,
    meta: {
      layout: MainLayout,
    },
  },
  {
    path: '/auth',
    component: () => import('@/modules/auth/views/AuthView.vue'),
    meta: {
      layout: AuthLayout,
    },
  },
  {
    path: '/registration',
    component: () => import('@/modules/auth/views/RegistrationView.vue'),
    meta: {
      layout: AuthLayout,
    },
  },
]

const allRoutes = [...routes, pokemon_info.router, pokemon_item.router, pokemon_table.router]

export const router = createRouter({
  history: createWebHistory(),
  routes: allRoutes,
})
// router.beforeEach((to) => {
//   const { t } = useI18n()
//   if (to.name === 'Pokemon Page' && to.params.name) {
//     document.title = t(`pokemons.${to.params.name}.name`)
//   }
// })

export default router
