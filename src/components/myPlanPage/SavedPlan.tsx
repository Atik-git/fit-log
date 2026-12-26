
import { Exercise } from "@/types/Exercise.type";
import ExerciseCard2 from "./ExerciseCard2";


const SavedPlan = ({exercises}:{exercises: Exercise[]}) => {

    return (
        <div className="grid grid-cols-1 gap-6">
        {exercises.map(exercise => <ExerciseCard2 key={exercise.id} exercise={exercise} source="saved"></ExerciseCard2>)}
        </div>
    );
};

export default SavedPlan;