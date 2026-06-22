// src/main.ts

import { createApp } from 'vue';
import App from './App.vue';
import './assets/styles.css';

// Création et montage de l'application
const app = createApp(App);

// Montage de l'application
app.mount('#app');

// Gestion des erreurs globales
app.config.errorHandler = (err, vm, info) => {
    console.error('Erreur Vue.js:', err);
    console.error('Info:', info);
};

// Gestion des avertissements en développement
if (import.meta.env.DEV) {
    app.config.warnHandler = (msg, vm, trace) => {
        console.warn('Avertissement Vue.js:', msg);
        console.warn('Trace:', trace);
    };
}