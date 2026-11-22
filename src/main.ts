import { createApp } from 'vue';
import App from './App.vue';
import './assets/styles.css';

// FontAwesome setup
import { library } from '@fortawesome/fontawesome-svg-core';
import {
    faArrowDown,
    faArrowUpRightFromSquare,
    faBolt,
    faBookOpen,
    faBullseye,
    faCalculator,
    faChartLine,
    faCheck,
    faCircleCheck,
    faFilePdf,
    faRotate,
    faTriangleExclamation,
    faTrophy
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

// Création de l'application
const app = createApp(App);

// Register FontAwesome
library.add(
    faArrowDown,
    faArrowUpRightFromSquare,
    faBolt,
    faBookOpen,
    faBullseye,
    faCalculator,
    faChartLine,
    faCheck,
    faCircleCheck,
    faFilePdf,
    faRotate,
    faTriangleExclamation,
    faTrophy,
    faWhatsapp
);
app.component('FontAwesomeIcon', FontAwesomeIcon);

// Montage de l'application
app.mount('#app');

// Gestion des erreurs globales
app.config.errorHandler = (err, _vm, info) => {
    console.error('Erreur Vue.js:', err);
    console.error('Info:', info);
};

// Gestion des avertissements en développement
if (import.meta.env.DEV) {
    app.config.warnHandler = (msg, _vm, trace) => {
        console.warn('Avertissement Vue.js:', msg);
        console.warn('Trace:', trace);
    };
}
