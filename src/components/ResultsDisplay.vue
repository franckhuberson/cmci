<template>
  <div v-if="average !== null" class="mt-5 animate-fade-in-up">
    <section class="score-result" :class="average >= 10 ? 'score-passed' : 'score-progress'" aria-live="polite">
      <div class="score-result-topline">
        <span class="score-result-icon"><FontAwesomeIcon :icon="average >= 10 ? ['fas', 'trophy'] : ['fas', 'chart-line']" aria-hidden="true" /></span>
        <span class="score-result-kicker">BILAN TRIMESTRIEL</span>
        <span class="score-result-status">{{ average >= 10 ? 'ADMIS(E)' : 'À POURSUIVRE' }}</span>
      </div>
      <div class="score-result-main">
        <p class="score-result-label">Moyenne trimestrielle</p>
        <p class="score-result-value">{{ average.toFixed(2) }}<span>/20</span></p>
        <div class="score-result-track" role="progressbar" :aria-valuenow="average" aria-valuemin="0" aria-valuemax="20" :aria-label="`Moyenne : ${average.toFixed(2)} sur 20`">
          <div class="score-result-fill" :style="{ width: (average / 20 * 100) + '%' }"></div>
        </div>
      </div>
      <div class="score-result-bottom">
        <FontAwesomeIcon :icon="average >= 10 ? ['fas', 'circle-check'] : ['fas', 'bullseye']" aria-hidden="true" />
        <span>{{ average >= 10 ? 'Félicitations, continue comme ça !' : 'Objectif du trimestre : 10/20' }}</span>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue';

export default defineComponent({
  name: 'ResultsDisplay',
  props: {
    average: {
      type: Number as PropType<number | null>,
      default: null
    }
  }
});
</script>

<style scoped>
.score-result { position: relative; overflow: hidden; padding: 24px 28px; color: #f6f6f2; background: #20211f; }
.score-result::after { content: ''; position: absolute; width: 230px; height: 230px; right: -80px; bottom: -145px; border: 1px solid rgba(217,255,72,.45); border-radius: 50%; box-shadow: 0 0 0 22px rgba(217,255,72,.04), 0 0 0 45px rgba(217,255,72,.03); pointer-events: none; }
.score-result-topline { position: relative; z-index: 1; display: flex; align-items: center; gap: 10px; }
.score-result-icon { display: grid; width: 30px; height: 30px; place-items: center; color: #171816; background: #d9ff48; }
.score-result-kicker,.score-result-status { font-size: 9px; font-weight: 700; letter-spacing: .13em; }
.score-result-kicker { color: #c5c7c0; }
.score-result-status { margin-left: auto; color: #d9ff48; }
.score-result-main { position: relative; z-index: 1; padding: 22px 0 16px; }
.score-result-label { margin: 0 0 2px; color: #a9aaa4; font-size: 11px; }
.score-result-value { margin: 0; color: #d9ff48; font-size: clamp(46px, 8vw, 68px); font-weight: 600; letter-spacing: -.075em; line-height: 1; }
.score-result-value span { margin-left: 5px; color: #a9aaa4; font-size: 20px; font-weight: 450; letter-spacing: -.04em; }
.score-result-track { width: min(100%, 320px); height: 4px; margin-top: 19px; background: rgba(255,255,255,.16); }
.score-result-fill { height: 100%; background: #d9ff48; transition: width .7s ease; }
.score-result-bottom { position: relative; z-index: 1; display: flex; align-items: center; gap: 8px; color: #f6f6f2; font-size: 11px; }
.score-result-bottom svg { color: #d9ff48; }
.score-progress .score-result-icon { background: #f6f6f2; }
.score-progress .score-result-status { color: #c5c7c0; }
@media (max-width: 480px) { .score-result { padding: 20px; } }
@media (prefers-reduced-motion: reduce) { .score-result-fill { transition: none; } }
</style>
