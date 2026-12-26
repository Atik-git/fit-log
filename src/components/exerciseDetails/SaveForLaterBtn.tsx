'use client'
import { ExerciseContext } from '@/context/ExerciseProvider';
import { Exercise } from '@/types/Exercise.type';
import { Bookmark } from 'lucide-react';
import { useContext, useState } from 'react';

const SaveForLaterBtn = ({exercise}: {exercise: Exercise}) => {
    const [isSaved, setIsSaved] = useState(false);

    const context = useContext(ExerciseContext);
        
            if(!context){
                throw new Error('Component must wrapped with the context provider');
            }
        
        const{ 
            setSavedExercises 
        } = context;
    
       
    
        const handleSaveForLaterBtnClicked = () => {
            setIsSaved(true);
            setSavedExercises(prev => [...prev, exercise])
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