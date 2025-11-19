<template>
  <label class="switch">
    <input type="checkbox" v-model="switchValue" class="switch__input" />
    <span class="switch__slider">
      <SunIcon class="switch__icon sun" />
      <MoonIcon class="switch__icon moon" />
    </span>
  </label>
</template>

<script setup>
import MoonIcon from '@/assets/icons/MoonIcon.vue'
import SunIcon from '@/assets/icons/SunIcon.vue'
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
})
const emits = defineEmits('update:modelValue')
const switchValue = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emits('update:modelValue', value)
  },
})
</script>

<style scoped lang="scss">
.switch {
  display: inline-block;
  position: relative;
  width: 60px;
  height: 34px;
}

.switch__input {
  height: 0;
  width: 0;
  opacity: 0;
}

.switch__slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  bottom: 0;
  right: 0;
  left: 0;
  border-radius: 34px;
  background-color: var(--input-bg);
  transition: 0.4s;
}
.switch__icon {
  position: absolute;
  width: 18px;
  height: 18px;
  bottom: 8px;
  left: 8px;
  transition:
    opacity 0.3s ease,
    transform 0.4s ease;
  pointer-events: none;
}

/* Изначально показываем только луну (если false) */
.sun {
  opacity: 0;
}
.moon {
  opacity: 1;
}

/* Когда включено — показываем солнце */
.switch__input:checked + .switch__slider .sun {
  opacity: 1;
}
.switch__input:checked + .switch__slider .moon {
  opacity: 0;
}

/* Движем обе — они едут вместе с кружком */
.switch__input:checked + .switch__slider .switch__icon {
  transform: translateX(26px);
}
.switch__slider::before {
  content: '';
  position: absolute;
  cursor: pointer;
  left: 4px;
  bottom: 4px;
  height: 26px;
  width: 26px;
  border-radius: 50%;
  background-color: var(--background-switch);
  transition: 0.4s;
}
.switch__input:focus + .switch__slider {
  box-shadow: 0 0 2px var(--switch-shadow);
}
.switch__input:checked + .switch__slider {
  background-color: rgb(255, 130, 130);
}
.switch__input:checked + .switch__slider::before {
  transform: translateX(26px);
  background-color: var(--background-switch);
}
</style>
