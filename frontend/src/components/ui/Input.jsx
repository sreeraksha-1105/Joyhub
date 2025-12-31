import React from 'react';

export function Input({ label, ...props }) {
    return (
        <div className="flex flex-col gap-1 w-full">
            {label && <label className="text-sm font-medium text-joy-text/80 ml-2">{label}</label>}
            <input
                className="px-4 py-2 rounded-full border-2 border-joy-primary/30 focus:border-joy-primary focus:outline-none bg-white/80 backdrop-blur-sm transition-all w-full"
                {...props}
            />
        </div>
    );
}
