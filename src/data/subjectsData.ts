// src/data/subjectsData.ts

import type { Class, SubjectsByClass } from '../types';

// Liste des classes disponibles
export const CLASSES: Class[] = [
    // Premier cycle
    { id: '6eme', name: '6ème' },
    { id: '5eme', name: '5ème' },
    { id: '4eme', name: '4ème' },
    { id: '3eme', name: '3ème' },
    
    // Second cycle - Seconde
    { id: 'seconde-a', name: 'Seconde A' },
    { id: 'seconde-c', name: 'Seconde C' },
    
    // Second cycle - Première
    { id: 'premiere-a1', name: 'Première A1' },
    { id: 'premiere-a2', name: 'Première A2' },
    { id: 'premiere-c', name: 'Première C' },
    { id: 'premiere-d', name: 'Première D' },
    
    // Second cycle - Terminale
    { id: 'terminale-a1', name: 'Terminale A1' },
    { id: 'terminale-a2', name: 'Terminale A2' },
    { id: 'terminale-c', name: 'Terminale C' },
    { id: 'terminale-d', name: 'Terminale D' }
];

// Matières et coefficients par classe selon la Circulaire N°275
export const SUBJECTS_BY_CLASS: SubjectsByClass = {
    // ===== PREMIER CYCLE (6ème - 3ème) =====
    '6eme': [
        { name: 'Français', coef: 3 },
        { name: 'Mathématiques', coef: 3 },
        { name: 'Anglais', coef: 2 },
        { name: 'Histoire-Géographie', coef: 2 },
        { name: 'SVT', coef: 2 },
        { name: 'Physique-Chimie', coef: 2 },
        { name: 'EDHC', coef: 1 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    '5eme': [
        { name: 'Français', coef: 3 },
        { name: 'Mathématiques', coef: 3 },
        { name: 'Anglais', coef: 2 },
        { name: 'Histoire-Géographie', coef: 2 },
        { name: 'SVT', coef: 2 },
        { name: 'Physique-Chimie', coef: 2 },
        { name: 'EDHC', coef: 1 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    '4eme': [
        { name: 'Français', coef: 4 },
        { name: 'Mathématiques', coef: 3 },
        { name: 'Anglais', coef: 2 },
        { name: 'Histoire-Géographie', coef: 2 },
        { name: 'SVT', coef: 2 },
        { name: 'Physique-Chimie', coef: 2 },
        { name: 'Allemand/Espagnol', coef: 1 },
        { name: 'EDHC', coef: 1 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    '3eme': [
        { name: 'Français', coef: 4 },
        { name: 'Mathématiques', coef: 3 },
        { name: 'Anglais', coef: 2 },
        { name: 'Histoire-Géographie', coef: 2 },
        { name: 'SVT', coef: 2 },
        { name: 'Physique-Chimie', coef: 2 },
        { name: 'Allemand/Espagnol', coef: 1 },
        { name: 'EDHC', coef: 1 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],

    // ===== SECONDE =====
    'seconde-a': [
        { name: 'Français', coef: 4 },
        { name: 'Mathématiques', coef: 3 },
        { name: 'Anglais', coef: 3 },
        { name: 'Histoire-Géographie', coef: 3 },
        { name: 'SVT', coef: 2 },
        { name: 'LV2', coef: 3 },
        { name: 'Physique-Chimie', coef: 2 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    'seconde-c': [
        { name: 'Français', coef: 3 },
        { name: 'Mathématiques', coef: 5 },
        { name: 'Anglais', coef: 3 },
        { name: 'Physique-Chimie', coef: 4 },
        { name: 'SVT', coef: 2 },
        { name: 'Histoire-Géographie', coef: 2 },
        { name: 'LV2', coef: 1 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 }
    ],

    // ===== PREMIÈRE =====
    'premiere-a1': [
        { name: 'Français', coef: 4 },
        { name: 'Philosophie', coef: 3 },
        { name: 'Mathématiques', coef: 3 },
        { name: 'Anglais', coef: 4 },
        { name: 'Histoire-Géographie', coef: 3 },
        { name: 'SVT', coef: 1 },
        { name: 'LV2', coef: 3 },
        { name: 'Physique-Chimie', coef: 1 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    'premiere-a2': [
        { name: 'Français', coef: 4 },
        { name: 'Philosophie', coef: 3 },
        { name: 'Mathématiques', coef: 2 },
        { name: 'Anglais', coef: 4 },
        { name: 'Histoire-Géographie', coef: 3 },
        { name: 'SVT', coef: 1 },
        { name: 'LV2', coef: 3 },
        { name: 'Physique-Chimie', coef: 1 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    'premiere-c': [
        { name: 'Français', coef: 3 },
        { name: 'Mathématiques', coef: 5 },
        { name: 'Anglais', coef: 2 },
        { name: 'Physique-Chimie', coef: 5 },
        { name: 'SVT', coef: 2 },
        { name: 'Histoire-Géographie', coef: 2 },
        { name: 'Philosophie', coef: 2 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    'premiere-d': [
        { name: 'Français', coef: 3 },
        { name: 'Mathématiques', coef: 4 },
        { name: 'Anglais', coef: 2 },
        { name: 'Physique-Chimie', coef: 4 },
        { name: 'SVT', coef: 4 },
        { name: 'Histoire-Géographie', coef: 2 },
        { name: 'Philosophie', coef: 2 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],

    // ===== TERMINALE =====
    'terminale-a1': [
        { name: 'Français', coef: 4 },
        { name: 'Philosophie', coef: 5 },
        { name: 'Mathématiques', coef: 4 },
        { name: 'Anglais', coef: 4 },
        { name: 'Histoire-Géographie', coef: 3 },
        { name: 'SVT', coef: 2 },
        { name: 'LV2', coef: 3 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    'terminale-a2': [
        { name: 'Français', coef: 4 },
        { name: 'Philosophie', coef: 5 },
        { name: 'Mathématiques', coef: 2 },
        { name: 'Anglais', coef: 4 },
        { name: 'Histoire-Géographie', coef: 3 },
        { name: 'SVT', coef: 2 },
        { name: 'LV2', coef: 3 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    'terminale-c': [
        { name: 'Français', coef: 4 },
        { name: 'Philosophie', coef: 5 },
        { name: 'Mathématiques', coef: 4 },
        { name: 'Anglais', coef: 4 },
        { name: 'Histoire-Géographie', coef: 3 },
        { name: 'SVT', coef: 2 },
        { name: 'LV2', coef: 3 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ],
    'terminale-d': [
        { name: 'Français', coef: 3 },
        { name: 'Mathématiques', coef: 4 },
        { name: 'Anglais', coef: 2 },
        { name: 'Physique-Chimie', coef: 4 },
        { name: 'SVT', coef: 4 },
        { name: 'Histoire-Géographie', coef: 2 },
        { name: 'Philosophie', coef: 2 },
        { name: 'EPS', coef: 1 },
        { name: 'Arts Plastique/Éd.Musicale', coef: 1 },
        { name: 'TICE (Facultatif)', coef: 1 },
        { name: 'Conduite ', coef: 1 },
    ]
};

// Fonction utilitaire pour récupérer les matières d'une classe
export const getSubjectsByClassId = (classId: string) => {
    return SUBJECTS_BY_CLASS[classId] || [];
};

// Fonction utilitaire pour récupérer le nom d'une classe par son ID
export const getClassNameById = (classId: string): string => {
    const found = CLASSES.find(c => c.id === classId);
    return found ? found.name : '';
};

// Fonction pour vérifier si une matière est facultative
export const isOptionalSubject = (subjectName: string): boolean => {
    return subjectName.includes('TICE') || subjectName.includes('Facultatif');
};

// Fonction pour obtenir le label complet d'une classe
export const getFullClassLabel = (classId: string): string => {
    const classMap: { [key: string]: string } = {
        '6eme': '6ème',
        '5eme': '5ème',
        '4eme': '4ème',
        '3eme': '3ème',
        'seconde-a': 'Seconde A (Littéraire)',
        'seconde-c': 'Seconde C (Scientifique)',
        'premiere-a1': 'Première A1 (Littéraire)',
        'premiere-a2': 'Première A2 (Littéraire)',
        'premiere-c': 'Première C (Scientifique)',
        'premiere-d': 'Première D (Biologie)',
        'terminale-a1': 'Terminale A1 (Littéraire)',
        'terminale-a2': 'Terminale A2 (Littéraire)',
        'terminale-c': 'Terminale C (Scientifique)',
        'terminale-d': 'Terminale D (Biologie)'
    };
    return classMap[classId] || classId;
};