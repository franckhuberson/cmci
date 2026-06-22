<!-- src/App.vue -->
<template>
  <div id="app" class="min-h-screen bg-gradient-to-b from-orange-50 via-white to-green-50">
    <!-- Bannière tricolore -->
    <div class="h-1 w-full flex fixed top-0 z-50">
      <div class="w-1/3 bg-[#FF8200]"></div>
      <div class="w-1/3 bg-white"></div>
      <div class="w-1/3 bg-[#009A44]"></div>
    </div>

    <AppHeader />
    
    <main class="max-w-2xl mx-auto px-4 py-6">
      <div class="text-center mb-8">
        <h2 class="text-2xl font-light text-gray-700">
          <span class="font-bold text-[#FF8200]">Simule</span> ta moyenne
        </h2>
        <p class="text-sm text-gray-400 mt-1">Choisis ta classe et saisis tes notes</p>
      </div>

      <ClassSelector
        v-model="selectedClassId"
        :classes="classes"
        @change="onClassChange"
      />

      <div v-if="selectedClassId && subjects.length > 0" class="animate-fade-in-up">
        <NotesForm
          :subjects="subjects"
          :error-message="errorMessage"
          :average="averageValue"
          :is-calculating="isCalculating"
          :is-exporting="isExporting"
          @validate="validateNote"
          @format="formatNote"
          @calculate="calculateAverage"
          @export="handleExportPDF"
        />

        <ResultsDisplay :average="averageValue" />
      </div>

      <div v-else class="mt-8 text-center">
        <div class="bg-white rounded-2xl shadow-sm border border-gray-100/80 p-8">
          <div class="text-5xl mb-4 opacity-30">📖</div>
          <p class="text-gray-500 font-medium">Sélectionne ta classe</p>
          <p class="text-sm text-gray-400 mt-1">Les matières apparaîtront ici</p>
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from 'vue';
import type { Subject } from './types';
import { CLASSES, SUBJECTS_BY_CLASS, getFullClassLabel } from './data/subjectsData';
import { useAverageCalculator } from './composables/useAverageCalculator';
import { usePdfExport } from './composables/usePdfExport';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import ClassSelector from './components/ClassSelector.vue';
import NotesForm from './components/NotesForm.vue';
import ResultsDisplay from './components/ResultsDisplay.vue';

export default defineComponent({
  name: 'App',
  components: {
    AppHeader,
    AppFooter,
    ClassSelector,
    NotesForm,
    ResultsDisplay
  },
  setup() {
    const classes = CLASSES;
    const selectedClassId = ref<string>('');
    
    const {
      subjects,
      average,
      averageValue,
      errorMessage,
      isCalculating,
      isExporting,
      validateNote,
      formatNote,
      calculateAverage,
      reset
    } = useAverageCalculator();

    const { exportPDF } = usePdfExport();

    const onClassChange = (classId: string) => {
      console.log('Classe sélectionnée:', classId);
      selectedClassId.value = classId;
      
      if (classId && SUBJECTS_BY_CLASS[classId]) {
        console.log('Matières trouvées:', SUBJECTS_BY_CLASS[classId]);
        subjects.value = SUBJECTS_BY_CLASS[classId].map(subject => ({
          ...subject,
          note: null
        }));
        reset();
      } else {
        console.log('Aucune matière trouvée pour cette classe');
        subjects.value = [];
        reset();
      }
    };

    const handleExportPDF = async () => {
      if (averageValue.value === null || averageValue.value === undefined) return;
      isExporting.value = true;
      try {
        await exportPDF(averageValue.value, selectedClassId.value, subjects.value);
      } catch (error) {
        console.error('Erreur PDF:', error);
      } finally {
        isExporting.value = false;
      }
    };

    // Watch pour déboguer
    watch(subjects, (newVal) => {
      console.log('subjects mis à jour:', newVal.length, 'matières');
    }, { deep: true });

    watch(selectedClassId, (newVal) => {
      console.log('selectedClassId mis à jour:', newVal);
    });

    return {
      classes,
      selectedClassId,
      subjects,
      average,
      averageValue,
      errorMessage,
      isCalculating,
      isExporting,
      onClassChange,
      validateNote,
      formatNote,
      calculateAverage,
      handleExportPDF,
      getFullClassLabel
    };
  }
});
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.4s ease-out forwards;
}
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>