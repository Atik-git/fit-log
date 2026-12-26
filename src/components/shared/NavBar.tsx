'use client'
import Image from 'next/image';
import Link from 'next/link';
import Logo from "@/assets/logo.png"
import React, { useContext, useState } from 'react';
import { usePathname } from 'next/navigation';
import { GiHamburgerMenu } from 'react-icons/gi';
import { RxCross1 } from 'react-icons/rx';
import { ExerciseContext } from '@/context/ExerciseProvider';

const NavBar = () => {
    const context = useContext(ExerciseContext);
        
            if(!context){
                throw new Error('Component must wrapped with the context provider');
            }
        
        const{
            planedExercises, 
            savedExercises,    
        } = context;

    const pathName = usePathname();
    const [isHamburgerActive, setIsHamburgerActive] = useState<boolean>(false);
    return (
        <nav className='bg-[#0A0A0A]  text-white relative'>

            <div className='container mx-auto px-3 py-6 md:px-6 '>
                <div className=' flex justify-between items-center  '>
                    {/* navbar brand logo */}
                    <div className=''>
                        <Link href={`/`}>
                            <div className='flex'>
                                <Image
                                    src={Logo}
                                    width={28}
                                    height={28}
                                    alt='fit-logo'>

                                </Image>

                                {/* brand name */}
                                <span className='text-white text-xl font-black ml-2'>
                                    FITLOG
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* navigation links */}
                    <div className=' hidden md:block'>
                        <Link
                            href={`/`}
                            onClick={() => setIsHamburgerActive(false)}
                            className={`${pathName === "/" ? "text-[#ccff00] text-sm font-bold" : "text-[#8E939D] text-sm font-medium hover:text-white transition-colors"}`}>
                            Workouts
                        </Link>
                        <Link
                            href={`/my-plan`}
                            onClick={() => setIsHamburgerActive(false)}
                            className={`${pathName === "/my-plan" ? "text-[#ccff00] text-sm font-bold ml-6" : "text-[#8E939D] text-sm font-medium hover:text-white transition-colors ml-6 "}`}>
                            My Plan
                        </Link>
                    </div>



                    {/* plan and saved counter badges */}
                    <div className='space-x-6 text-[#8E939D] text-sm font-medium '>
                        {/* plan badge */}
                        <Link href="/my-plan">
                            <span className='hover:text-white'>
                            Plan <span className='border px-1.5 rounded-full  text-black bg-[#ccff00] font-bold text-center'>{planedExercises.length}</span>
                            </span>
                        </Link>
                        <Link href="/my-plan">
                            {/* saved badge */}
                            <span className='border px-2 py-1 rounded-full hover:text-white'>
                                Saved {savedExercises.length}
                            </span>
                        </Link>

                    </div>

                    {/* hamburger and close icon for mobile phone */}
                    <button
                        onClick={() => setIsHamburgerActive(prev => !prev)}
                        className='md:hidden transition-all duration-500 ease-in'>
                        <span className='text-[#ccff00] text-2xl'>
                            {isHamburgerActive? <RxCross1 /> : <GiHamburgerMenu />  }
                            

                        </span>
                    </button>
                </div>






                {/* navigation links dropdown menu for mobile phone */}
                <div className={`grid grid-cols-1 absolute bg-black top-full w-full  left-0 right-0 md:hidden transition duration-300 ease-in overflow-hidden z-50
                ${isHamburgerActive
                        ? 'max-h-40 opacity-100 '
                        : 'max-h-0 opacity-0'}`}>
                    <Link
                        href={`/`}
                        onClick={() => setIsHamburgerActive(false)}
                        className={`ml-2 py-1 ${pathName === "/" ? "text-[#ccff00] text-sm font-bold" : "text-[#8E939D] text-sm font-medium hover:text-white transition-colors"}`}>
                        Workouts
                    </Link>
                    <Link
                        href={`/my-plan`}
                        onClick={() => setIsHamburgerActive(false)}
                        className={`ml-2 py-1 ${pathName === "/my-plan" ? "text-[#ccff00] text-sm font-bold" : "text-[#8E939D] text-sm font-medium hover:text-white transition-colors "}`}>
                        My Plan
                    </Link>
                </div>
            </div>


        </nav>
    );
};

export default NavBar;