'use client';
import Fallback from "@/components/myPlanPage/Fallback";
import SavedPlan from "@/components/myPlanPage/SavedPlan";
import TodaysPlan from "@/components/myPlanPage/TodaysPlan";
import { ExerciseContext } from "@/context/ExerciseProvider";
import { ChevronDown } from "lucide-react";
import { Oswald } from "next/font/google";
import { useContext, useState } from "react";

const oswald = Oswald({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const MyPlanPage = () => {

    const context = useContext(ExerciseContext);
    const [activeTab, setActiveTab] = useState('today');
    const [sortBy, setSortBy] = useState('Duration');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    if(!context){
        throw new Error('Component must wrapped with the context provider');
    }

    const{planedExercises, savedExercises } = context;

    const sortedPlanedExercise = [...planedExercises].sort((a,b) => {
        if(sortBy === "Duration"){
            return b.duration - a.duration;
        }
        if(sortBy === "Calories"){
            return b.caloriesBurned - a.caloriesBurned;
        }
        if(sortBy === "Rating"){
            return b.rating - a.rating;
        }
        
        return 0;
    })

    const sortedSavedExercise = [...savedExercises].sort((a,b) => {
        if(sortBy === "Duration"){
            return b.duration - a.duration;
        }
        if(sortBy === "Calories"){
            return b.caloriesBurned - a.caloriesBurned;
        }
        if(sortBy === "Rating"){
            return b.rating - a.rating;
        }
        
        return 0;
    })



    return (
        <div className="min-h-[calc(100svh-72px)] bg-[#08090C] text-white px-3 py-2  md:py-8 md:px-6 container  mx-auto flex flex-col gap-6 select-none">
            {/* Header Section */}
            <header className="flex flex-col gap-1.5">
                <h1 className={`${oswald.className} text-3xl md:text-4xl font-extrabold  uppercase text-[#F3F4F6]`}>
                    MY PLAN
                </h1>
                <p className="text-sm text-gray-500 font-medium tracking-tight">
                    Cap of five lifts for today. Finish them, then load more.
                </p>
            </header>

            {/* Stats Summary Card */}
            <section className="grid grid-cols-3 gap-4 md:gap-8 bg-[#0F1117] border border-[#1A1D26]/70 rounded-2xl p-5 md:p-7 md:px-9 shadow-lg">
                {/* Exercises */}
                <div className="flex flex-col gap-1 md:gap-2">
                    <span className="text-[11px] md:text-xs font-semibold text-gray-500 uppercase">
                        Exercises
                    </span>
                    <span className="text-3xl md:text-5xl font-black text-[#D8FF00]">
                        {activeTab === "today" && `${planedExercises.length}` }
                        {activeTab === "saved" && `${savedExercises.length}` }
                    </span>
                </div>

                {/* Minutes */}
                <div className="flex flex-col gap-1 md:gap-2 border-l border-[#1A1D26]/50 pl-4 md:pl-8">
                    <span className="text-[11px] md:text-xs font-semibold text-gray-500 uppercase">
                        Minutes
                    </span>
                    <span className="text-3xl md:text-5xl font-black text-white">
                        {activeTab === "today" && `${planedExercises.map(exercise => exercise.duration).reduce((acc, value) => acc + value, 0)}` }
                        {activeTab === "saved" && `${savedExercises.map(exercise => exercise.duration).reduce((acc, value) => acc + value, 0)}` }
                    </span>
                </div>

                {/* Calories */}
                <div className="flex flex-col gap-1 md:gap-2 border-l border-[#1A1D26]/50 pl-4 md:pl-8">
                    <span className="text-[11px] md:text-xs font-semibold text-gray-500 uppercase ">
                        Calories
                    </span>
                    <span className="text-3xl md:text-5xl font-black text-white">
                        {activeTab === "today" && `${planedExercises.map(exercise => exercise.caloriesBurned).reduce((acc, value) => acc + value, 0)}` }
                        {activeTab === "saved" && `${savedExercises.map(exercise => exercise.caloriesBurned).reduce((acc, value) => acc + value, 0)}` }
                    </span>
                </div>
            </section>

            {/* Filters & Tabs Bar */}
            <section className="flex items-center justify-between gap-2 mt-1">
                {/* Toggle Pill Buttons */}
                <div className="flex bg-[#0F1117]/80 border border-[#1A1D26]/60 rounded-full p-1 max-w-fit">
                    <button
                        type="button"
                        onClick={() => setActiveTab('today')}
                        className={`px-3 py-1.5 rounded-full text-xs md:text-sm transition-all duration-200 ${activeTab === 'today'
                            ? 'bg-[#1D212E] text-white shadow-sm font-bold border border-[#2A3042]'
                            : 'text-gray-500 hover:text-gray-300 font-semibold border border-transparent'
                            }`}
                    >
                        {`Today's Plan`}
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('saved')}
                        className={`px-3 py-1.5 rounded-full text-xs md:text-sm transition-all duration-200 ${activeTab === 'saved'
                            ? 'bg-[#1D212E] text-white shadow-sm font-bold border border-[#2A3042]'
                            : 'text-gray-500 hover:text-gray-300 font-semibold border border-transparent'
                            }`}
                    >
                        Saved
                    </button>
                </div>

                {/* Sort By Dropdown */}
                <div className="relative">
                    <div className="flex items-center gap-2 text-xs md:text-sm">
                        <span className="text-gray-500 font-medium">Sort By</span>
                        <button
                            type="button"
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center gap-1.5 bg-[#0F1117] border border-[#1A1D26] hover:border-[#2A3042] px-3.5 py-1.5 rounded-xl text-white font-medium transition-all text-xs md:text-sm"
                        >
                            {sortBy}
                            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
                        </button>
                    </div>

                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-1.5 w-36 bg-[#0F1117] border border-[#1A1D26] rounded-xl shadow-xl z-10 overflow-hidden">
                            {['Duration', 'Calories', 'Rating'].map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => {
                                        setSortBy(option);
                                        setIsDropdownOpen(false);
                                    }}
                                    className="w-full text-left px-4 py-2 text-xs md:text-sm hover:bg-[#1D212E] transition-colors text-gray-300 first:rounded-t-xl last:rounded-b-xl"
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Content Area with Dotted/Dashed Border Container */}
           <section className="">

                    {activeTab === 'today' && (
                        planedExercises.length !== 0
                        ? <TodaysPlan exercises={sortedPlanedExercise}></TodaysPlan>
                        : <Fallback/>
                    )   }
                    {activeTab === 'saved' &&  (
                        savedExercises.length !== 0
                        ? <SavedPlan exercises={sortedSavedExercise} ></SavedPlan>
                        : <Fallback/>
                    ) }
           </section>

        </div>
    );
};

export default  MyPlanPage ;