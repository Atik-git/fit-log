
import ExerciseCard2 from "./ExerciseCard2";
import { Exercise } from "@/types/Exercise.type";


const TodaysPlan = ( {exercises}: {exercises: Exercise[]}) => {

    return (
        <div className="grid grid-cols-1 gap-6">
            {
                exercises.map((exercise) => <ExerciseCard2 key={exercise.id} exercise={exercise} source = 'today' ></ExerciseCard2>)
            }
        </div>
    );
};

export default TodaysPlan;