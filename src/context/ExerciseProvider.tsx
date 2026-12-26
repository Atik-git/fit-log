'use client';
import { Exercise, ExerciseContextType } from '@/types/Exercise.type';
import  { createContext, useState } from 'react';

export const ExerciseContext = createContext<ExerciseContextType | null>(null)

const ExerciseProvider = ({
    children
}: {
    children: React.ReactNode
}) => {

    const [planedExercises, setPlanedExercises] = useState<Exercise[]>([]);
    const [savedExercises, setSavedExercises] = useState<Exercise[]>([]);
    const [isAdded, setIsAdded] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    const sharedData: ExerciseContextType = {
        planedExercises, 
        setPlanedExercises,
        savedExercises,
        setSavedExercises,
    }

    return (
        <ExerciseContext.Provider value= {sharedData}>{children}</ExerciseContext.Provider>
    );
};

export default ExerciseProvider;