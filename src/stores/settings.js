import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', {
  state: () => {
    return {
      isLightTheme: true,
      isBurgerOpen: false,
    }
  },
  getters: {
    getColor() {
      return this.isLightTheme ? 'black' : 'white'
    },
  },
  actions: {
    toggleBurger() {
      this.isBurgerOpen = !this.isBurgerOpen
      if (this.isBurgerOpen === true) document.body.classList.add('no-scroll')
      else document.body.classList.remove('no-scroll')
    },
  },
})
