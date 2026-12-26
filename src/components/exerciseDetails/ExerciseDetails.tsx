

import { Exercise } from '@/types/Exercise.type';
import Image from 'next/image';
import AddToTodaysListBtn from './AddToTodaysListBtn';
import SaveForLaterBtn from './SaveForLaterBtn';




const ExerciseDetails = async ({
    params
}: {
    params: Promise<{ id: string }>
}) => {

     

    const { id } = await params;

    const res = await fetch(
        `https://api.abcz.workers.dev/api/fitlog/${id}`
    );

    if (!res.ok) {
        throw new Error("Failed to fetch exercise");
    }

    const exercise: Exercise = await res.json();

    console.log(exercise);

    const {
        name,
        image,
        muscleGroups,
        equipment,
        difficulty,
        duration,
        caloriesBurned,
        sets,
        reps,
        rating,
        description,
        instructions,
    } = exercise;

    const exerciseInfo = [
        { label: "Equipment", value: equipment },
        { label: "Difficulty", value: difficulty },
        { label: "Sets", value: sets },
        { label: "Reps", value: reps },
        { label: "Duration", value: `${duration} min` },
        { label: "Calories", value: `${caloriesBurned} kcal` },
        { label: "Rating", value: rating },
    ];


    return (
        <div className='container mx-auto px-4 py-8 md:px-6 md:py-12 text-white'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12'>

                {/* Exercise Image */}
                <div className="relative w-full aspect-4/5 md:aspect-4/5 overflow-hidden rounded-xl">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>

                {/* Exercise Information */}
                <div className=''>

                    {/* name and Description */}
                    <div>
                        <h1 className="font-bold text-3xl md:text-4xl uppercase leading-tight">
                            {name}
                        </h1>

                        <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                            {description}
                        </p>

                        {/* Muscle Groups */}
                        <div className="flex flex-wrap gap-2 mt-4">
                            {muscleGroups.map((muscle) => (
                                <span
                                    key={muscle}
                                    className="bg-[#ccff00] text-black text-xs font-bold px-3 py-1 rounded-full"
                                >
                                    {muscle}
                                </span>
                            ))}
                        </div>
                    </div>
                    {/* Exercise information table */}
                    <div className='bg-[#17181d] border border-white/10 rounded-xl overflow-hidden mt-6'>
                        {exerciseInfo.map((item, index) => (
                            <div
                                key={item.label}
                                className={`flex justify-between items-center px-4 py-3 ${index !== exerciseInfo.length - 1
                                        ? "border-b border-white/5"
                                        : ""
                                    }`}
                            >
                                <span className="text-xs uppercase tracking-wide text-gray-400">
                                    {item.label}
                                </span>

                                <span className="text-sm font-medium text-gray-200">
                                    {item.value}
                                </span>
                            </div>
                        ))}
                    </div>

                     {/* Instructions */}
                    <div className='mt-6'>
                        <h2 className="font-bold text-sm uppercase mb-4">
                            Instructions
                        </h2>

                        <ol className="list-decimal pl-5 space-y-3 text-sm text-gray-400 leading-relaxed">
                            {instructions.map((instruction, index) => (
                                <li key={index} className="pl-1">
                                    {instruction}
                                </li>
                            ))}
                        </ol>
                    </div>


                     {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-6 space-y-3">

                        <AddToTodaysListBtn exercise={exercise} ></AddToTodaysListBtn>

                       <SaveForLaterBtn exercise={exercise}></SaveForLaterBtn>

                    </div>
                </div>


            </div>
        </div>
    );
};

export default ExerciseDetails;