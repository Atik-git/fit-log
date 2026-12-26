

import { ExerciseCardProp } from "@/types/Exercise.type";


const ExerciseCard2 = ({exercise}:ExerciseCardProp) => {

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

    return (
        <div>
            
        </div>
    );
};

export default ExerciseCard2;