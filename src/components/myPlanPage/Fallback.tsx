import Link from "next/link";


const Fallback = () => {
    return (
        <div>
            <main className="flex-1 min-h-95  flex flex-col items-center justify-center border border-dashed border-[#1E2330]  rounded-2xl bg-[#090A0E] px-6 py-12 text-center">
                <div className="flex flex-col items-center max-w-sm gap-5">
                    {/* Header & Subtext */}
                    <div className="flex flex-col gap-2.5">
                        <h2 className="text-2xl md:text-3xl font-extrabold tracking-wide uppercase font-mono text-[#F3F4F6]">
                            NOTHING HERE YET
                        </h2>
                        <p className="text-xs md:text-sm text-gray-500 font-medium leading-relaxed max-w-70 md:max-w-none mx-auto">
                            Browse the library and add a lift to get today moving.
                        </p>
                    </div>

                    {/* Call to Action Button */}
                    <Link
                        href={`/`}
                        type="button"
                        className="inline-flex items-center gap-2 bg-[#D8FF00] hover:bg-[#c2e500] text-black font-extrabold text-xs md:text-sm px-6 py-2.5 rounded-full shadow-[0_4px_16px_rgba(216,255,0,0.25)] hover:shadow-[0_4px_20px_rgba(216,255,0,0.4)] transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Go to workouts
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default Fallback;