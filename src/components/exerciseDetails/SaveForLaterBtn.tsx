'use client'
import { ExerciseContext } from '@/context/ExerciseProvider';
import { Exercise } from '@/types/Exercise.type';
import { Bookmark } from 'lucide-react';
import { useContext, useState } from 'react';
import { toast } from 'react-toastify';

const SaveForLaterBtn = ({ exercise }: { exercise: Exercise }) => {

    const context = useContext(ExerciseContext);

    if (!context) {
        throw new Error('Component must wrapped with the context provider');
    }

    const {
        savedExercises,
        setSavedExercises
    } = context;

    const [isSaved, setIsSaved] = useState(false);

    const handleSaveForLaterBtnClicked = () => {
        setIsSaved(true);

        if (savedExercises.find(savedExercise => savedExercise.id === exercise.id)) {
            toast.warn(`${exercise.name} is already exist in saved plan`)
        } else {
            setSavedExercises(prev => [...prev, exercise])
            toast.success(`${exercise.name} is added to the saved plan`);
        }

    }

    return (
        <button
            onClick={handleSaveForLaterBtnClicked}
            className={`flex items-center justify-center gap-2 border border-white/15 text-white px-5 py-3 rounded-lg text-sm transition-colors
                 ${isSaved
                    ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                    : "border border-white/15 text-white hover:bg-white/5"
                }`}
        >
            <Bookmark size={17} fill={isSaved ? "currentColor" : "none"} />
            {isSaved ? "Saved" : "Save for later"}
        </button>
    );
};

export default SaveForLaterBtn;