import Image from 'next/image';
import Link from 'next/link';
import Logo from "@/assets/logo.png"
import React from 'react';

const NavBar = () => {
    return (
        <nav className='bg-[#0A0A0A] px-6 py-6 text-white'>

            <div className='container mx-auto flex justify-between items-center'>
                {/* navbar brand logo */}
                <div className='border border-white'>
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
                <div className='flex items-center gap-6'>
                    <Link 
                    href={`/workouts`}
                    className={`text-[#8E939D] text-sm font-medium hover:text-white transition-colors`}>
                        Workouts
                    </Link>
                    <Link 
                    href={`/my-plan`}
                    className={`text-[#8E939D] text-sm font-medium hover:text-white transition-colors`}>
                        My Plan
                    </Link>
                </div>

                {/* plan and saved counter badges */}
                <div className='border border-white'>

                </div>
            </div>


        </nav>
    );
};

export default NavBar;