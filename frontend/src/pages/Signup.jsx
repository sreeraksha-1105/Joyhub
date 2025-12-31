import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Link, useNavigate } from 'react-router-dom';

export function Signup() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8000/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            if (response.ok) {
                // Auto login or redirect to login
                navigate('/login');
            } else {
                alert('Signup failed');
            }
        } catch (error) {
            console.error('Signup error', error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="w-full max-w-md space-y-6">
                <h2 className="text-3xl font-bold text-center text-joy-text">Join JoyHub</h2>
                <form onSubmit={handleSignup} className="space-y-4">
                    <Input
                        label="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Choose a username"
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Choose a password"
                        required
                    />
                    <Button type="submit" className="w-full">Sign Up</Button>
                </form>
                <div className="text-center text-sm">
                    Already have an account? <Link to="/login" className="text-joy-primary font-semibold hover:underline">Sign in</Link>
                </div>
            </Card>
        </div>
    );
}
