import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Link, useNavigate } from 'react-router-dom';

export function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:8000/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            if (response.ok) {
                navigate('/');
            } else {
                alert('Login failed');
            }
        } catch (error) {
            console.error('Login error', error);
            alert('Login error');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <Card className="w-full max-w-md space-y-6">
                <h2 className="text-3xl font-bold text-center text-joy-text">Welcome Back</h2>
                <form onSubmit={handleLogin} className="space-y-4">
                    <Input
                        label="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username"
                        required
                    />
                    <Input
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />
                    <Button type="submit" className="w-full">Sign In</Button>
                </form>
                <div className="text-center text-sm">
                    Don't have an account? <Link to="/signup" className="text-joy-primary font-semibold hover:underline">Sign up</Link>
                </div>
            </Card>
        </div>
    );
}
