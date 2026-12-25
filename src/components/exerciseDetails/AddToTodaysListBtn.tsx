'use client'

import { CalendarPlus } from 'lucide-react';
import React, { useState } from 'react';

const AddToTodaysListBtn = () => {

    const [isAdded, setIsAdded] = useState(false);

    return (
        <button
            onClick={() => setIsAdded(true)}
            className={`flex items-center justify-center gap-2 bg-[#ccff00] text-black px-5 py-3 rounded-lg font-bold text-sm transition-colors 
            ${isAdded
                    ? "bg-gray-500 text-white cursor-not-allowed"
                    : "bg-[#ccff00] text-black hover:bg-[#b9eb00]"
                }`}
        >
            <CalendarPlus size={17} />
            {isAdded ? "Added to today's plan" : "Add to today's plan"}
        </button>
    );
};

export default AddToTodaysListBtn;