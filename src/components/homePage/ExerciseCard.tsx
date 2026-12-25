import Image, { StaticImageData } from "next/image";
import { Clock, Flame, Star } from "lucide-react";
import { ExerciseCardProp } from "@/types/Exercise.type";
import Link from "next/link";

const ExerciseCard = ({ exercise }: ExerciseCardProp) => {

    const {
        id,
        image,
        name,
        equipment,
        muscleGroups,
        duration,
        caloriesBurned,
        rating,
    } = exercise


    return (
        <Link href={`/exercises/${id}`}>
            <div className="w-full  overflow-hidden rounded-2xl border border-white/10 bg-[#17181d] text-white">

                {/* Exercise Image */}
                <div className="relative aspect-video w-full">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 380px"
                    />
                </div>

                {/* Exercise Details */}
                <div className="p-5">

                    {/* Muscle Group Badges */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {muscleGroups.map((muscle, index) => (
                            <span
                                key={index}
                                className="rounded-full bg-[#ccff00] px-3 py-1 text-[11px] font-bold uppercase text-black"
                            >
                                {muscle}
                            </span>
                        ))}
                    </div>

                    {/* Exercise Name */}
                    <h3 className="text-xl font-bold uppercase leading-tight">
                        {name}
                    </h3>

                    {/* Equipment */}
                    <p className="mt-1 text-sm text-gray-400">
                        {equipment}
                    </p>

                    {/* Divider */}
                    <div className="my-4 border-t border-white/10" />

                    {/* Exercise Statistics */}
                    <div className="flex items-center gap-4 text-xs text-gray-400">

                        <div className="flex items-center gap-1.5">
                            <Clock size={15} />
                            <span>{duration} min</span>
                        </div>

                        <div className="flex items-center gap-1.5">
                            <Flame size={15} />
                            <span>{caloriesBurned} kcal</span>
                        </div>

                        <div className="flex items-center gap-1.5">
                            <Star size={15} />
                            <span>{rating}</span>
                        </div>

                    </div>

                </div>
            </div>
        </Link>
    );
};

export default ExerciseCard;