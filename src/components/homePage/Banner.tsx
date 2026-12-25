import Image from 'next/image';
import heroImage from '@/assets/banner.png'
import { Inter } from "next/font/google";
import { Oswald } from "next/font/google";

const oswald = Oswald({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const Banner = () => {
    return (
        <div className='md:bg-[#222630] min-h-[calc(100svh-72px)] text-white container mx-auto px-3 md:px-12 md:flex rounded-[30px] '>
            {/* hero details */}
            <div className={` ${inter.className}space-y-3 md:space-y-5 py-6 md:py-0 flex-1 flex flex-col justify-center`}>
                {/* hero-section-label */}
                <p className='text-xs font-bold text-[#ccff00]'>
                    WORKOUT LIBRARY
                </p>

                {/* hero-section-title */}
                <h1 className={`${oswald.className} mt-5 md:mt-6 mb-5 md:mb-7 text-5xl md:text-[57px] md:tracking-[-1.5px] font-black leading-[0.95] scale-y-110 md:scale-y-125`}>
                    TRAIN WITH INTENT.LOG <br /> EVERY SET
                </h1>

                {/*hero-section-description  */}
                <p className={` ${inter.className} text-base md:text-lg text-gray-400 md:w-130 md:leading-tight`}>
                    {` FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
                    into today's plan, and watch the week's work add up.`}
                </p>


                {/* browse workouts button */}
                <a 
                href='#library'
                className={`${inter.className} bg-[#ccff00] text-sm text-black px-3 py-1.5 rounded-lg w-full mt-5 text-center font-bold md:w-60 `}>
                    BROWSE WORKOUTS →
                </a>
            </div>

            {/* hero-image */}
            <div className='flex justify-center items-center md:justify-end  flex-1'>
                <Image
                    src={heroImage}
                    width={450}
                    height={450}
                    alt='banner image'
                    className="w-full max-w-112.5 h-auto object-contain"
                     />
            </div>
        </div>
    );
};

export default Banner;