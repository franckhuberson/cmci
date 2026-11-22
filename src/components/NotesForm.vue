<!-- src/components/NotesForm.vue -->
<template>
  <div class="bg-white rounded-2xl shadow-sm border border-gray-100/80 p-5 transition-all hover:shadow-md">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <span class="notes-section-icon w-6 h-6 flex items-center justify-center text-xs"><FontAwesomeIcon :icon="['fas', 'book-open']" aria-hidden="true" /></span>
        Moyennes par matière
      </h3>
      <span class="text-[10px] text-gray-400 bg-gray-50 px-2 py-1 rounded-full">
        {{ subjects.length }} matières
      </span>
    </div>

    <div class="space-y-2">
      <div
        v-for="(subject, index) in subjects"
        :key="index"
        class="subject-item group flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50/70 transition-all border border-transparent hover:border-gray-100"
        :class="{
          'subject-note-pass': isNoteValid(subject) && Number(subject.note) >= 10,
          'subject-note-low': isNoteValid(subject) && Number(subject.note) < 10 && Number(subject.note) >= 0,
          'opacity-60 bg-gray-50/30': isOptionalSubject(subject.name)
        }"
      >
        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2">
            <span class="text-sm font-medium text-gray-700 truncate" :class="{ 'text-gray-400': isOptionalSubject(subject.name) }">
              {{ subject.name }}
            </span>
            <span class="subject-coef text-[10px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0">
              ×{{ subject.coef }}
            </span>
            <span v-if="isOptionalSubject(subject.name)" class="text-[8px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full flex-shrink-0 uppercase tracking-wider">
              Facultatif
            </span>
          </div>
          <p v-if="isOptionalSubject(subject.name)" class="text-[9px] text-gray-400 mt-0.5">
            <FontAwesomeIcon :icon="['fas', 'bolt']" class="mr-1" aria-hidden="true" /> Moyenne facultative : tu peux laisser vide.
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
            :aria-label="`Moyenne pour ${subject.name} sur 20`"
            class="note-entry w-16 px-2 py-1.5 text-center text-gray-700 font-medium text-sm transition-all"
            :class="{ 'opacity-60': isOptionalSubject(subject.name) }"
            :placeholder="isOptionalSubject(subject.name) ? '–' : ''"
          >
          <span class="text-[10px] text-gray-400 w-5">/20</span>
        </div>
      </div>
    </div>

    <div v-if="errorMessage" class="mt-4 p-3 bg-red-50/80 rounded-xl border border-red-100/50">
      <p class="text-xs text-red-500 flex items-center gap-2">
        <FontAwesomeIcon :icon="['fas', 'triangle-exclamation']" class="text-red-400" aria-hidden="true" />
        {{ errorMessage }}
      </p>
    </div>

    <!-- SECTION BOUTONS -->
    <div class="mt-5 flex flex-col sm:flex-row gap-3">
      <!-- Bouton Calculer - visible UNIQUEMENT avant le calcul -->
      <button
        v-if="average === null"
        @click="$emit('calculate')"
        :disabled="isCalculating"
        class="action-calculate flex-1 font-semibold py-3 px-6 rounded-xl active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="!isCalculating" class="flex items-center justify-center gap-2">
          <FontAwesomeIcon :icon="['fas', 'calculator']" aria-hidden="true" /> Calculer ma moyenne trimestrielle
        </span>
        <span v-else class="flex items-center justify-center gap-2">
          <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
          Calcul...
        </span>
      </button>

      <!-- Boutons APRÈS le calcul -->
      <template v-if="average !== null">
        <!-- Bouton Recalculer -->
        <button
          @click="handleRecalculate"
          :disabled="isCalculating"
          class="flex-1 bg-gray-100 text-gray-600 font-semibold py-3 px-6 rounded-xl hover:bg-gray-200 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="!isCalculating" class="flex items-center justify-center gap-2"><FontAwesomeIcon :icon="['fas', 'rotate']" aria-hidden="true" /> Recalculer</span>
          <span v-else class="flex items-center justify-center gap-2">
            <span class="w-4 h-4 border-2 border-gray-500/30 border-t-gray-700 rounded-full animate-spin"></span>
            Recalcul...
          </span>
        </button>

        <!-- Bouton Télécharger PDF -->
        <button
          @click="$emit('export')"
          :disabled="isExporting"
          class="action-export flex-1 font-semibold py-3 px-6 rounded-xl active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="!isExporting" class="flex items-center justify-center gap-2"><FontAwesomeIcon :icon="['fas', 'file-pdf']" aria-hidden="true" /> Télécharger PDF</span>
          <span v-else class="flex items-center justify-center gap-2">
            <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            Génération...
          </span>
        </button>
      </template>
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
  emits: ['validate', 'format', 'calculate', 'export', 'reset'],
  methods: {
    isOptionalSubject,
    isNoteValid(subject: Subject): boolean {
      return subject.note !== null && subject.note !== undefined;
    },
    handleRecalculate() {
      this.$emit('reset');
      this.$emit('calculate');
    }
  }
});
</script>

<style scoped>
@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
