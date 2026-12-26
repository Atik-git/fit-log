'use client'

import { ExerciseContext } from '@/context/ExerciseProvider';
import { Exercise } from '@/types/Exercise.type';
import { CalendarPlus } from 'lucide-react';
import { useContext, useState } from 'react';

const AddToTodaysListBtn = ({exercise}:{exercise:Exercise}) => {
    const context = useContext(ExerciseContext);
    
        if(!context){
            throw new Error('Component must wrapped with the context provider');
        }
    
    const{
        setPlanedExercises, 
    } = context;

    const [isAdded, setIsAdded] = useState(false);

    const handleAddToToadaysListBtnClicked = () => {
        setIsAdded(true);
        setPlanedExercises(prev => [...prev, exercise])
    }
    return (
        <button
            onClick={handleAddToToadaysListBtnClicked}
            className={`flex items-center justify-center gap-2 bg-[#ccff00] text-black px-5 py-3 rounded-lg font-bold text-sm transition-colors 
            ${isAdded
                    ? "bg-gray-500 text-white cursor-not-allowed"
                    : "bg-[#ccff00] text-black hover:bg-[#b9eb00]"
                }`}
        >
            <CalendarPlus size={17} />
            {isAdded ? "Added to today's plan" : "Add to today's plan"}
        </button>
    );
};

export default AddToTodaysListBtn;