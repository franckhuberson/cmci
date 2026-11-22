// src/composables/useAverageCalculator.ts

import { ref, computed } from 'vue';
import type { Subject } from '../types';
import { isOptionalSubject } from '../data/subjectsData';

export function useAverageCalculator() {
    const subjects = ref<Subject[]>([]);
    const average = ref<number | null>(null);
    const errorMessage = ref<string>('');
    const isCalculating = ref<boolean>(false);
    const isExporting = ref<boolean>(false);

    const averageValue = computed<number | null>(() => {
        if (average.value === null || average.value === undefined) {
            return null;
        }
        return Number(average.value);
    });

    const validateNote = (subject: Subject): void => {
        const noteValue = subject.note;
        
        // Si c'est une matière facultative et que la note est vide, on ignore
        if (isOptionalSubject(subject.name) && (noteValue === null || noteValue === undefined || noteValue === '')) {
            errorMessage.value = '';
            return;
        }

        // Si la note est vide ou null, on ne fait rien
        if (noteValue === null || noteValue === undefined || noteValue === '') {
            return;
        }

        const note = Number(noteValue);
        
        if (isNaN(note)) {
            subject.note = null;
            errorMessage.value = 'Saisis une moyenne valide.';
            return;
        }
        
        if (note < 0) {
            subject.note = 0;
            errorMessage.value = 'La moyenne par matière ne peut pas être inférieure à 0.';
        } else if (note > 20) {
            subject.note = 20;
            errorMessage.value = 'La moyenne par matière ne peut pas dépasser 20.';
        } else {
            errorMessage.value = '';
        }
    };

    const formatNote = (subject: Subject): void => {
        const noteValue = subject.note;
        if (noteValue === null || noteValue === undefined || noteValue === '') {
            return;
        }
        
        const num = Number(noteValue);
        if (!isNaN(num)) {
            subject.note = Math.round(num * 2) / 2;
        }
    };

    const calculateAverage = (): void => {
        isCalculating.value = true;
        errorMessage.value = '';

        // Vérifier que toutes les matières obligatoires ont une note
        const requiredSubjects = subjects.value.filter(s => !isOptionalSubject(s.name));
        const allRequiredFilled = requiredSubjects.every(subject => {
            const note = subject.note;
            return note !== null && note !== undefined && note !== '' && !isNaN(Number(note));
        });

        if (!allRequiredFilled) {
            errorMessage.value = 'Renseigne la moyenne de chaque matière obligatoire.';
            average.value = null;
            isCalculating.value = false;
            return;
        }

        let totalPoints = 0;
        let totalCoef = 0;

        subjects.value.forEach(subject => {
            const noteValue = subject.note;
            // Ignorer les matières facultatives sans note
            if (isOptionalSubject(subject.name) && (noteValue === null || noteValue === undefined || noteValue === '')) {
                return;
            }
            
            const note = Number(noteValue);
            const coef = subject.coef;
            
            if (!isNaN(note)) {
                totalPoints += note * coef;
                totalCoef += coef;
            }
        });

        if (totalCoef > 0) {
            setTimeout(() => {
                average.value = totalPoints / totalCoef;
                errorMessage.value = '';
                isCalculating.value = false;
            }, 400);
        } else {
            average.value = null;
            errorMessage.value = 'Erreur de calcul';
            isCalculating.value = false;
        }
    };

    const reset = (): void => {
        average.value = null;
        errorMessage.value = '';
        isCalculating.value = false;
        isExporting.value = false;
    };

    return {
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
    };
}
