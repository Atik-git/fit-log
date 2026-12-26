import { Dispatch, SetStateAction } from "react";

export interface Exercise {
  id: number;
  name: string;
  image: string;
  muscleGroups: string[];
  equipment: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: number;
  caloriesBurned: number;
  sets: number;
  reps: string;
  rating: number;
  description: string;
  instructions: string[];
}

export interface ExerciseCardProp{
    exercise: Exercise;
}

export interface ExerciseContextType {
  planedExercises: Exercise[];
  setPlanedExercises: Dispatch<SetStateAction<Exercise[]>>;
  savedExercises: Exercise[];
  setSavedExercises: Dispatch<SetStateAction<Exercise[]>>;

}