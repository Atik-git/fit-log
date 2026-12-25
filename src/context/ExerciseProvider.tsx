import { Exercise, ExerciseContextType } from '@/types/Exercise.type';
import  { createContext, useState } from 'react';

const ExerciseContext = createContext(null)

const ExerciseProvider = () => {

    const [planedExercises, setPlanedExercises] = useState<Exercise[]>([]);
    const [savedExercises, setSavedExercises] = useState<Exercise[]>([]);

    const sharedData: ExerciseContextType = {
        planedExercises, 
        setPlanedExercises,
        savedExercises,
        setSavedExercises
    }

    return (
        <ExerciseContext.Provider value= {sharedData}>{children}</ExerciseContext.Provider>
    );
};

export default ExerciseProvider;