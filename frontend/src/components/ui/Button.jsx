import React from 'react';

export function Button({ children, onClick, className = '', variant = 'primary', ...props }) {
    const baseStyle = "px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-md flex items-center justify-center";
    const variants = {
        primary: "bg-gradient-to-r from-joy-primary to-blue-400 text-white hover:shadow-lg",
        secondary: "bg-white text-joy-text border-2 border-joy-primary hover:bg-joy-blue",
        ghost: "bg-transparent text-joy-text hover:bg-joy-blue/30"
    };

    return (
        <button
            className={`${baseStyle} ${variants[variant]} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
}
