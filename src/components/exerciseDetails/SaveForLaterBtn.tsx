'use client'
import { Bookmark } from 'lucide-react';
import { useState } from 'react';

const SaveForLaterBtn = () => {
    const [isSaved, setIsSaved] = useState(false);
    return (
        <button
            onClick={() => setIsSaved(true)}
            className={`flex items-center justify-center gap-2 border border-white/15 text-white px-5 py-3 rounded-lg text-sm transition-colors
                 ${isSaved
                    ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                    : "border border-white/15 text-white hover:bg-white/5"
                }`}
        >
            <Bookmark size={17} fill={isSaved ? "currentColor" : "none"} />
            {isSaved ? "Saved" : "Save for later"}
        </button>
    );
};

export default SaveForLaterBtn;