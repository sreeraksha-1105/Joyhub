import React from 'react';
import { Navbar } from '../components/Navbar';
import { JoyChat } from '../components/JoyChat';
import { Card } from '../components/ui/Card';

const MOVIES = [
    { title: "The Cosmic Journey", image: "https://placehold.co/300x450/1a1a2e/FFF?text=Cosmic" },
    { title: "Love in Lavender", image: "https://placehold.co/300x450/F3E5F5/333?text=Love" },
    { title: "Action Hero", image: "https://placehold.co/300x450/e91e63/FFF?text=Action" },
    { title: "Mystery of Blue", image: "https://placehold.co/300x450/E0F7FA/333?text=Mystery" },
    { title: "Comedy Central", image: "https://placehold.co/300x450/FFEB3B/333?text=Comedy" },
];

export function Home() {
    return (
        <div className="min-h-screen pb-20">
            <Navbar />

            <header className="px-6 py-10 text-center">
                <h1 className="text-4xl font-bold text-joy-text mb-4">Welcome to JoyHub</h1>
                <p className="text-lg text-joy-text/80 max-w-2xl mx-auto">
                    Your personal entertainment universe. Chat with Joy to find your next favorite movie.
                </p>
            </header>

            <main className="px-6 max-w-7xl mx-auto">
                <h2 className="text-2xl font-bold mb-6 text-joy-text">Trending Now</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {MOVIES.map((movie, idx) => (
                        <Card key={idx} className="p-0 overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer">
                            <img src={movie.image} alt={movie.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="p-4">
                                <h3 className="font-semibold text-lg truncate text-joy-text">{movie.title}</h3>
                            </div>
                        </Card>
                    ))}
                </div>
            </main>

            <JoyChat />
        </div>
    );
}
