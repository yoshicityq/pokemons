import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './styles/themes.css'
import App from './App.vue'
import router from './router'
import { createI18n } from 'vue-i18n'
import messages from './plugins/i18n'
const app = createApp(App)
const i18n = createI18n({
  locale: 'ru', // set locale
  legacy: false,
  mode: 'composition',
  useScope: 'global',
  globalInjection: true,
  fallbackLocale: 'ru', // set fallback locale
  messages, // set locale messages
})
app.use(createPinia())
app.use(i18n)
app.use(router)

function setDocumentTitle(route) {
  const titleKey = route?.meta?.title
  if (titleKey === 'Pokemon Page') {
    document.title = i18n.global.t(`pokemons.${route.params.name}.name`)
    return
  }
  if (typeof titleKey === 'string' && titleKey.length) {
    // use i18n global instance to translate
    const translated = i18n.global.t(titleKey)
    document.title = translated || document.title
  }
}

// run on each navigation
router.afterEach((to) => {
  setDocumentTitle(to)
})

// set title for initial route when router is ready
router.isReady().then(() => {
  setDocumentTitle(router.currentRoute.value)
  app.mount('#app')
})
