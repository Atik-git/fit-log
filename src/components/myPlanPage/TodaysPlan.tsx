
import ExerciseCard2 from "./ExerciseCard2";
import { Exercise } from "@/types/Exercise.type";


const TodaysPlan = ( {exercises}: {exercises: Exercise[]}) => {

    return (
        <div>
            {
                exercises.map((exercise, i) => <ExerciseCard2 key={i} exercise={exercise}></ExerciseCard2>)
            }
        </div>
    );
};

export default TodaysPlan;