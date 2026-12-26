'use client'

import { Exercise, } from "@/types/Exercise.type";
import { Check, Clock, Flame, Star, X } from "lucide-react";
import Image from "next/image";
import { Oswald } from "next/font/google";
import Link from "next/link";
import { useContext } from "react";
import { ExerciseContext } from "@/context/ExerciseProvider";
import { toast } from "react-toastify";

const oswald = Oswald({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});


const ExerciseCard2 = ({
    exercise,
    source
}: {
    exercise: Exercise;
    source: "today" | "saved"
}) => {

    const context = useContext(ExerciseContext);

    if (!context) {
        throw new Error('Component must be wrapped within the context provider')
    }

    const {
        setPlanedExercises,
        setSavedExercises,
    } = context

    const {
        id,
        name,
        image,
        equipment,
        duration,
        caloriesBurned,
        rating,
    } = exercise;

    const handleRemove = () => {
        if (source === "today") {
            setPlanedExercises(prev =>
                prev.filter(exercise => exercise.id !== id)
            );
            toast(`${exercise.name} is removed`)
        }
        if (source === "saved") {
            setSavedExercises(prev =>
                prev.filter(exercise => exercise.id !== id)
            );
            toast(`${exercise.name} is removed`)
        }
    }
    const handleMark = () => {
        if (source === "today") {
            setPlanedExercises(prev =>
                prev.filter(exercise => exercise.id !== id)
            );
            toast(`${exercise.name} is done`)
        }
        if (source === "saved") {
            setSavedExercises(prev =>
                prev.filter(exercise => exercise.id !== id)
            );
            toast(`${exercise.name} is done`)
        }
    }


    return (
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#11141C] border border-[#1E2330] rounded-2xl p-4 sm:p-5 transition-colors hover:border-[#2A3042]">
            {/* Mobile Close Button (top-right corner) */}
            <button
                type="button"
                onClick={handleRemove}
                aria-label="Remove exercise"
                className="sm:hidden absolute top-3.5 right-3.5 p-1 text-gray-500 hover:text-white transition-colors"
            >
                <X className="w-4 h-4" />
            </button>

            {/* Left: Thumbnail + Info */}
            <div className="flex items-center gap-4 min-w-0 pr-7 sm:pr-0">
                <div className="w-20 h-16 sm:w-32 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-[#1A1D26]">
                    <Image
                        src={image}
                        alt={name}
                        width={200}
                        height={200}
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="flex flex-col gap-1 min-w-0">
                    <h3 className={`${oswald.className} text-lg sm:text-xl font-extrabold uppercase  text-white truncate`}>
                        {name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 font-medium truncate">
                        {equipment}
                    </p>

                    {/* Meta Stats */}
                    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 mt-1 text-xs sm:text-sm text-gray-300">
                        <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#D8FF00]" />
                            {duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Flame className="w-3.5 h-3.5 text-[#D8FF00]" />
                            {caloriesBurned}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Star
                                className="w-3.5 h-3.5 text-[#D8FF00]" />
                            {rating}
                        </span>
                    </div>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t border-[#1E2330] sm:border-t-0">

                <Link
                    href={`/exercises/${id}`}
                    type="button"
                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-full border border-[#2A3042] text-white text-xs sm:text-sm font-medium hover:bg-[#1D212E] transition-colors whitespace-nowrap"
                >
                    View Details
                </Link>


                <button
                    type="button"
                    onClick={handleMark}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D8FF00] hover:bg-[#c2e500] text-black text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
                >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    Mark as Done
                </button>

                {/* Desktop Close Button */}
                <button
                    type="button"
                    onClick={handleRemove}
                    aria-label="Remove exercise"
                    className="hidden sm:inline-flex p-1.5 ml-1 text-gray-500 hover:text-white transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

        </div>
    );
};

export default ExerciseCard2;