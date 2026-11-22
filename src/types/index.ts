// src/types/index.ts

// Type pour une matière
export interface Subject {
    name: string;
    coef: number;
    note?: number | string | null;
}

// Type pour une classe
export interface Class {
    id: string;
    name: string;
}

// Type pour les données des matières par classe
export interface SubjectsByClass {
    [key: string]: Subject[];
}

// Type pour le résultat du calcul
export interface CalculationResult {
    average: number | null;
    totalPoints: number;
    totalCoef: number;
    isPassed: boolean;
}

// Type pour les props des composants
export interface ClassSelectorProps {
    selectedClass: string;
    classes: Class[];
}

export interface NotesFormProps {
    subjects: Subject[];
}

export interface ResultsDisplayProps {
    average: number | null;
}

export interface PdfExportProps {
    average: number | null;
    subjects: Subject[];
    selectedClass: string;
    classes: Class[];
}
