
import { Dumbbell } from 'lucide-react';
import { Oswald } from "next/font/google";

const oswald = Oswald({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export default function Footer() {
    return (
        <footer >
            <div className="w-full bg-[#08090C] border-t border-[#1A1D26] px-3 py-6 md:px-6 mt-20 container mx-auto">
                <div className=" mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
                    {/* Brand Logo */}
                    <div className="flex items-center gap-2">
                        <Dumbbell className="w-5 h-5 text-[#D8FF00] fill-[#D8FF00]" />
                        <span className={`${oswald.className} text-base font-extrabold uppercase text-white`}>
                            FITLOG
                        </span>
                    </div>

                    {/* Copyright Text */}
                    <p className="text-xs sm:text-sm text-gray-500 font-medium text-center sm:text-right">
                        © 2026 FitLog — Workout Library. Train hard, log honest.
                    </p>
                </div>
            </div>
        </footer>
    );
}