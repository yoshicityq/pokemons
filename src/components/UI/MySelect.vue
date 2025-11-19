<template>
  <div class="my-select">
    <button class="my-select__button" @click="showOptions">
      <component class="my-select__button_icon" :is="localeHandle.icon" />
      <p>{{ localeHandle.title }}</p>
      <ChevronIcon :active="optionVisibility" />
    </button>
    <ul v-if="optionVisibility" class="my-select__options">
      <li class="option" v-for="option in options" @click="changeLang(option.value)">
        <component :is="option.icon" />
        <p>{{ option.title }}</p>
        <CheckIcon v-if="option.value === modelValue" />
      </li>
    </ul>
  </div>
</template>

<script setup>
import CheckIcon from '@/assets/icons/CheckIcon.vue'
import ChevronIcon from '@/assets/icons/ChevronIcon.vue'
import { computed, onMounted, ref } from 'vue'

const props = defineProps({
  options: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
})
const emits = defineEmits(['update:modelValue'])
const localeHandle = computed(() => props.options.find((item) => item.value === props.modelValue))
const optionVisibility = ref(false)
const showOptions = () => {
  optionVisibility.value = !optionVisibility.value
}
const changeLang = (value) => {
  emits('update:modelValue', value)
}
</script>

<style scoped lang="scss">
.my_select {
  position: relative;
}
.my-select__button {
  height: 40px;
  min-width: 100px;
  background-color: var(--input-bg);
  border: 1px solid var(--input-border);
  border-radius: 5px;
  cursor: pointer;
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: var(--text-main);
  padding: 5px 10px;
  &_icon {
    width: 20px;
    height: auto;
  }
}
.my-select__options {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 5px;
  position: absolute;
  background-color: var(--input-bg);
  width: 100px;
  padding: 5px 10px;
  border-top: none;
  border-left: 1px solid var(--input-border);
  border-right: 1px solid var(--input-border);
  border-bottom: 1px solid var(--input-border);
  border-radius: 8px;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  margin-top: 10px;
  color: var(--text-main);
}
.option {
  display: flex;
  gap: 5px;
  cursor: pointer;
}
</style>
