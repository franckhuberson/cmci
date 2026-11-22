<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-200/50 p-5 mb-5 transition-all hover:shadow-md hover:border-amber-200/50">
    <label class="block text-sm font-medium text-gray-700 tracking-wider mb-2 items-center gap-2">
      <FontAwesomeIcon :icon="['fas','book-open']" class="text-amber-500" />
      Sélectionne ta classe
    </label>
    <select
      :value="modelValue"
      @change="onChange"
      class="w-full px-4 py-3 bg-gray-50/50 border-0 rounded-xl text-gray-700 text-base font-medium appearance-none focus:ring-2 focus:ring-amber-500/40 focus:bg-white transition-all cursor-pointer select-custom hover:bg-gray-100/50"
    >
      <option value="" disabled class="text-gray-400">-- Sélectionne ton niveau --</option>
      <option v-for="classe in classes" :key="classe.id" :value="classe.id" class="text-gray-800">
        {{ classe.name }}
      </option>
    </select>
    
    <!-- Message de confirmation avec animation -->
    <div v-if="modelValue" class="mt-2 flex items-center gap-1.5 text-[10px] text-amber-500 font-medium animate-slide-down">
      <FontAwesomeIcon :icon="['fas','check']" class="text-green-500" />
      {{ getFullClassLabel(modelValue) }}
    </div>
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
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23171816' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 12px;
  padding-right: 2.5rem;
  transition: all 0.3s ease;
}

@keyframes slide-down {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-down {
  animation: slide-down 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>
