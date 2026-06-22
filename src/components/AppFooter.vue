<!-- src/components/AppFooter.vue -->
<template>
  <footer class="mt-12 border-t border-gray-100/80 py-6">
    <div class="max-w-2xl mx-auto px-4 text-center">
      <div class="flex justify-center gap-3 mb-3">
        <span class="w-8 h-1 rounded-full bg-[#FF8200]"></span>
        <span class="w-8 h-1 rounded-full bg-gray-200"></span>
        <span class="w-8 h-1 rounded-full bg-[#009A44]"></span>
      </div>
      <p class="text-xs text-gray-400">
        CMCI · <span class="text-gray-300">Calcul de Moyenne Côte d'Ivoire</span>
      </p>
      <p class="text-[10px] text-gray-300 mt-1">
        Conforme à la Circulaire N°275 · 2026
      </p>
    </div>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'AppFooter'
});
</script>