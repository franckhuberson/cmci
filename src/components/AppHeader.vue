<template>
  <header id="top" class="site-header">
    <a class="brand-lockup" href="#top" aria-label="CMCI — accueil">
      <span class="brand-mark" aria-hidden="true"><span>CM</span><i></i></span>
      <span class="brand-name">CMCI<span>Éducation · Côte d’Ivoire</span></span>
    </a>
    <nav class="header-nav" aria-label="Navigation principale">
      <a href="#calculateur">Calculateur</a>
      <span class="header-edition">ÉDITION 2026</span>
    </nav>
    <a class="header-cta" href="#calculateur">Calculer ma moyenne <FontAwesomeIcon :icon="['fas', 'arrow-up-right-from-square']" aria-hidden="true" /></a>
  </header>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({ name: 'AppHeader' });
</script>
