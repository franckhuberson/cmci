<!-- src/components/ClassSelector.vue -->
<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100/80 p-5 mb-5 transition-all hover:shadow-md">
    <label class="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
      📚 Ta classe
    </label>
    <select
      :value="modelValue"
      @change="onChange"
      class="w-full px-4 py-3 bg-gray-50/80 border-0 rounded-xl text-gray-700 text-base font-medium appearance-none focus:ring-2 focus:ring-[#FF8200]/30 focus:bg-white transition-all cursor-pointer select-custom"
    >
      <option value="" disabled class="text-gray-400">-- Sélectionne ton niveau --</option>
      <option v-for="classe in classes" :key="classe.id" :value="classe.id">
        {{ classe.name }}
      </option>
    </select>
    <p v-if="modelValue" class="text-[10px] text-[#FF8200] mt-2 font-medium">
      ✓ {{ getFullClassLabel(modelValue) }}
    </p>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { Class } from '../types';
import { getFullClassLabel } from '../data/subjectsData';

export default defineComponent({
  name: 'ClassSelector',
  props: {
    modelValue: {
      type: String,
      default: ''
    },
    classes: {
      type: Array as PropType<Class[]>,
      required: true
    }
  },
  emits: ['update:modelValue', 'change'],
  methods: {
    onChange(event: Event) {
      const select = event.target as HTMLSelectElement;
      const value = select.value;
      this.$emit('update:modelValue', value);
      this.$emit('change', value);
    },
    getFullClassLabel
  }
});
</script>

<style scoped>
.select-custom {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23FF8200' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 12px;
  padding-right: 2.5rem;
}
</style>