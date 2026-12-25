import React from 'react';
import { Oswald } from 'next/font/google';
import { Exercise } from '@/types/Exercise.type';
import ExerciseCard from './ExerciseCard';
import Link from 'next/link';

const oswald = Oswald({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
})

const getExercises = async () => {
    const res = await fetch('https://api.abcz.workers.dev/api/fitlog')

    return res.json();
}

const ExerciseLibraray = async () => {

    const exercises: Exercise[] = await getExercises();

    return (
        <div className='container mx-auto px-3'>
            {/* library section heading */}
            <div className='space-y-3 md:mt-20 md:mb-10'>
                {/* library section title */}
                <h2 className={`${oswald.className} text-3xl md:text-5xl font-bold`}>
                    THE LIBRARY
                </h2>
                {/* section description */}
                <p className={`text-sm text-gray-400 md:text-lg`}>
                    Twelve lifts covering every major muscle group.
                </p>

            </div>

            {/* exersice cards */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-6'>
                    {
                        exercises.map(exercise => <ExerciseCard key={exercise.id} exercise={exercise}></ExerciseCard>)
                    }
                
            </div>

        </div>
    );
};

export default ExerciseLibraray;