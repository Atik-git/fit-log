import Banner from "@/components/homePage/Banner";
import ExerciseLibrary from "@/components/homePage/ExerciseLibrary";
import Image from "next/image";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="scroll-smooth">
      <section>
        <Banner/>
      </section>
      {/* exercise library section */}
      <section id="library" className="mt-10">
        <Suspense  fallback={<p>Loading exercises....</p>}>
          <ExerciseLibrary/>
        </Suspense>
      </section>
    </div>
  );
}
