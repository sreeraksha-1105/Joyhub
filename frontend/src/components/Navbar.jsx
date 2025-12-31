import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/Button';

export function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        // clear token locally if stored
        navigate('/login');
    };

    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-40">
            <Link to="/" className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-joy-primary to-joy-accent">
                JoyHub
            </Link>
            <div className="flex gap-4">
                <Button variant="ghost" onClick={() => navigate('/')}>Home</Button>
                <Button variant="secondary" onClick={handleLogout}>Sign Out</Button>
            </div>
        </nav>
    );
}
