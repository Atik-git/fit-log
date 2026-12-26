
import { Exercise } from "@/types/Exercise.type";
import ExerciseCard2 from "./ExerciseCard2";


const SavedPlan = ({exercises}:{exercises: Exercise[]}) => {

    return (
        <div>
        {exercises.map(exercise => <ExerciseCard2 key={exercise.id} exercise={exercise}></ExerciseCard2>)}
        </div>
    );
};

export default SavedPlan;