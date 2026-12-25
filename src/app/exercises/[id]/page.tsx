import ExerciseDetails from "@/components/exerciseDetails/ExerciseDetails";
import { Suspense } from "react";


const ExerciseDetailsPage = ({
    params,
}: {
    params: Promise<{ id: string }>;
}) => {
    return (
        <Suspense fallback={<div className="text-white p-6">Loading exercise...</div>}>
            <ExerciseDetails params={params} />
        </Suspense>
    );
};

export default ExerciseDetailsPage;