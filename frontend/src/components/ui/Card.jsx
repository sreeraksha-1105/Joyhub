import React from 'react';

export function Card({ children, className = '', ...props }) {
    return (
        <div className={`bg-white/60 backdrop-blur-md rounded-2xl shadow-xl p-6 border border-white/50 ${className}`} {...props}>
            {children}
        </div>
    );
}
