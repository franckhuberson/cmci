<template>
  <footer class="site-footer">
    <div class="footer-brand">CMCI<span>Calcul de moyenne en Côte d’Ivoire</span></div>
    <p>Conforme à la Circulaire N°275 · 2026</p>
    <a href="https://wa.me/2250749000009" target="_blank" rel="noopener noreferrer" aria-label="Nous contacter sur WhatsApp">
      <FontAwesomeIcon :icon="['fab', 'whatsapp']" aria-hidden="true" /> Nous contacter sur WhatsApp
    </a>
  </footer>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({ name: 'AppFooter' });
</script>
