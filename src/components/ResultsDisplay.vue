<!-- src/components/ResultsDisplay.vue -->
<template>
  <div v-if="average !== null" class="mt-5 animate-fade-in-up">
    <div class="rounded-2xl p-6 text-center text-white relative overflow-hidden" :class="average >= 10 ? 'bg-gradient-to-br from-[#009A44] to-[#007a35]' : 'bg-gradient-to-br from-[#FF8200] to-[#e67500]'">
      <div class="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5 blur-2xl"></div>
      <div class="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/5 blur-2xl"></div>
      
      <div class="relative z-10">
        <p class="text-sm font-light opacity-80">Moyenne générale</p>
        <p class="text-5xl font-bold my-1 tracking-tight">
          {{ average.toFixed(2) }}
          <span class="text-2xl font-light opacity-70">/ 20</span>
        </p>
        <div class="max-w-[200px] mx-auto mt-3 bg-white/20 rounded-full h-1.5 overflow-hidden">
          <div class="h-full bg-white rounded-full transition-all duration-700" :style="{ width: (average / 20 * 100) + '%' }"></div>
        </div>
        <div class="mt-3">
          <p class="text-lg font-semibold" v-if="average >= 10">🎉 Félicitations !</p>
          <p class="text-lg font-semibold" v-else>💪 Courage !</p>
          <p class="text-xs opacity-75 mt-1">
            {{ average >= 10 ? 'Tu es admis(e), continue comme ça !' : 'Tu y es presque, ne lâche rien !' }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

import type { PropType } from 'vue';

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
.animate-fade-in-up {
  animation: fadeInUp 0.4s ease-out forwards;
}
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>