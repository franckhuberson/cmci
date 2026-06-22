<!-- src/components/AppHeader.vue -->
<template>
  <header class="pt-4 pb-2 px-4 bg-white/80 backdrop-blur-sm border-b border-gray-100/50">
    <div class="max-w-2xl mx-auto flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF8200] to-[#e67500] flex items-center justify-center shadow-lg shadow-orange-200/50">
          <span class="text-white font-bold text-lg">C</span>
        </div>
        <div>
          <h1 class="text-xl font-bold text-gray-800 tracking-tight leading-none">CMCI</h1>
          <p class="text-[10px] text-gray-400 font-medium tracking-wider uppercase">Calcul de moyenne</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-[10px] text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
          🇨🇮 Côte d'Ivoire
        </span>
      </div>
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'AppHeader'
});
</script>