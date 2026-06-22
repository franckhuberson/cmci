<!-- src/components/NotesForm.vue -->
<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100/80 p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <span class="w-6 h-6 rounded-full bg-[#FF8200]/10 text-[#FF8200] flex items-center justify-center text-xs">📝</span>
        Mes notes
      </h3>
      <span class="text-[10px] text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
        {{ subjects.length }} matières
      </span>
    </div>

    <div class="space-y-2">
      <div
        v-for="(subject, index) in subjects"
        :key="index"
        class="group flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50/70 transition-all border border-transparent hover:border-gray-100"
        :class="{
          'border-l-4 border-l-[#009A44]': isNoteValid(subject) && subject.note! >= 10,
          'border-l-4 border-l-[#FF8200]': isNoteValid(subject) && subject.note! < 10 && subject.note! >= 0,
          'opacity-60 bg-gray-50/30': isOptionalSubject(subject.name)
        }"
      >
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-sm font-medium text-gray-700 truncate" :class="{ 'text-gray-400': isOptionalSubject(subject.name) }">
              {{ subject.name }}
            </span>
            <span class="text-[10px] font-bold text-[#FF8200] bg-orange-50 px-1.5 py-0.5 rounded-full flex-shrink-0">
              ×{{ subject.coef }}
            </span>
            <span v-if="isOptionalSubject(subject.name)" class="text-[8px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full flex-shrink-0 uppercase tracking-wider">
              Facultatif
            </span>
          </div>
          <p v-if="isOptionalSubject(subject.name)" class="text-[9px] text-gray-400 mt-0.5">
            ⚡ Optionnelle - tu peux laisser vide
          </p>
        </div>
        <div class="flex items-center gap-1 flex-shrink-0">
          <input
            type="number"
            v-model.number="subject.note"
            @input="$emit('validate', subject)"
            @blur="$emit('format', subject)"
            min="0"
            max="20"
            step="0.5"
            class="w-16 px-2 py-1.5 text-center rounded-lg border-0 bg-gray-50/80 text-gray-700 font-medium text-sm focus:ring-2 focus:ring-[#FF8200]/30 focus:bg-white transition-all"
            :class="{ 'opacity-60': isOptionalSubject(subject.name) }"
            :placeholder="isOptionalSubject(subject.name) ? '–' : ''"
          >
          <span class="text-[10px] text-gray-400 w-5">/20</span>
        </div>
      </div>
    </div>

    <div v-if="errorMessage" class="mt-4 p-3 bg-red-50/80 rounded-xl border border-red-100/50">
      <p class="text-xs text-red-500 flex items-center gap-2">
        <span class="text-red-400">⚠️</span>
        {{ errorMessage }}
      </p>
    </div>

    <div class="mt-5 flex flex-col sm:flex-row gap-3">
      <button
        @click="$emit('calculate')"
        :disabled="isCalculating"
        class="flex-1 bg-[#FF8200] text-white font-semibold py-3 px-6 rounded-xl hover:bg-[#e67500] active:scale-[0.98] transition-all shadow-lg shadow-orange-200/50 hover:shadow-orange-300/50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="!isCalculating" class="flex items-center justify-center gap-2">
          <span>🧮</span> Calculer ma moyenne
        </span>
        <span v-else class="flex items-center justify-center gap-2">
          <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          Calcul...
        </span>
      </button>
      <button
        v-if="average !== null"
        @click="$emit('export')"
        :disabled="isExporting"
        class="flex-1 bg-[#009A44] text-white font-semibold py-3 px-6 rounded-xl hover:bg-[#00803a] active:scale-[0.98] transition-all shadow-lg shadow-green-200/50 hover:shadow-green-300/50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="!isExporting" class="flex items-center justify-center gap-2">📄 Télécharger PDF</span>
        <span v-else class="flex items-center justify-center gap-2">
          <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          Génération...
        </span>
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';
import type { Subject } from '../types';
import { isOptionalSubject } from '../data/subjectsData';

export default defineComponent({
  name: 'NotesForm',
  props: {
    subjects: {
      type: Array as PropType<Subject[]>,
      required: true
    },
    errorMessage: {
      type: String,
      default: ''
    },
    average: {
      type: Number as PropType<number | null>,
      default: null
    },
    isCalculating: {
      type: Boolean,
      default: false
    },
    isExporting: {
      type: Boolean,
      default: false
    }
  },
  emits: ['validate', 'format', 'calculate', 'export'],
  methods: {
    isOptionalSubject,
    isNoteValid(subject: Subject): boolean {
      return subject.note !== null && subject.note !== undefined;
    }
  }
});
</script>

<style scoped>
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>