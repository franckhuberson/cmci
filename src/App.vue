<template>
  <div id="app" class="site-shell min-h-screen">
    <AppHeader />
    <main class="site-main">
      <section class="hero-panel" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> L’outil de suivi scolaire ivoirien</p>
          <h2 id="hero-title">Tes moyennes.<br /><span>Ta progression.</span></h2>
          <p class="hero-description">Saisis les moyennes de chaque matière, puis calcule ta moyenne trimestrielle.</p>
          <a href="#calculateur" class="hero-link">Commencer le calcul <FontAwesomeIcon :icon="['fas', 'arrow-down']" aria-hidden="true" /></a>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="hero-art-ring"></div>
          <div class="hero-score"><span>OBJECTIF</span><strong>20<span>/20</span></strong><i>Le prochain chapitre<br />commence ici.</i></div>
          <span class="hero-art-index">CMCI · 2026</span>
        </div>
        <div class="hero-bottom"><span>01 — CALCULER</span><span>Une méthode simple, des résultats lisibles</span><span>ABIDJAN, CI</span></div>
      </section>

      <section id="calculateur" class="calculator-section">
        <div class="section-heading">
          <div><p class="eyebrow section-kicker">02 — TON ESPACE</p><h3>Calcul de ta moyenne trimestrielle</h3></div>
          <p>Renseigne ta classe et la moyenne de chaque matière<br />pour obtenir ton bilan trimestriel.</p>
        </div>

        <div class="calculator-layout">
          <aside class="calculator-sidebar">
            <ClassSelector v-model="selectedClassId" :classes="classes" @change="onClassChange" />
            <div class="sidebar-note"><span>À SAVOIR</span><p>Les matières et leurs coefficients s’adaptent automatiquement à ta classe.</p></div>
          </aside>

          <div class="calculator-content">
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
                @reset="reset"
              />
              <ResultsDisplay :average="averageValue" />
            </div>
            <div v-else class="empty-state">
              <span class="empty-number">00</span>
              <div><p class="empty-title">Ton espace de saisie</p><p class="empty-copy">Choisis ta classe pour afficher les matières et renseigner leurs moyennes.</p></div>
              <FontAwesomeIcon class="empty-arrow" :icon="['fas', 'arrow-up-right-from-square']" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>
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

    // Watch pour déboguer - avec types explicites
    watch(subjects, (newVal: Subject[]) => {
      console.log('subjects mis à jour:', newVal.length, 'matières');
    }, { deep: true });

    watch(selectedClassId, (newVal: string) => {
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
      getFullClassLabel,
      reset
    };
  }
});
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes fadeInUp {
  from { 
    opacity: 0; 
    transform: translateY(16px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}
</style>
