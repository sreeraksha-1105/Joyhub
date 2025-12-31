import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

export function JoyChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([{ sender: 'joy', text: "Hi! I'm Joy. Ask me anything about movies!" }]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const toggleChat = () => setIsOpen(!isOpen);

    const sendMessage = async () => {
        if (!input.trim()) return;
        const userMsg = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const res = await fetch('http://localhost:8000/joy/ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: userMsg.text })
            });
            const data = await res.json();
            setMessages(prev => [...prev, { sender: 'joy', text: data.response }]);
        } catch (err) {
            setMessages(prev => [...prev, { sender: 'joy', text: "Oops, I'm having trouble connecting to my brain." }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {!isOpen && (
                <Button onClick={toggleChat} className="rounded-full w-14 h-14 p-0 shadow-xl flex items-center justify-center animate-bounce">
                    <MessageCircle size={32} />
                </Button>
            )}
            {isOpen && (
                <Card className="w-80 h-96 flex flex-col p-4 shadow-2xl animate-fade-in-up bg-opacity-90">
                    <div className="flex justify-between items-center border-b pb-2 mb-2">
                        <div className="font-bold text-lg text-joy-primary">Joy</div>
                        <button onClick={toggleChat} className="text-gray-500 hover:text-gray-800"><X size={20} /></button>
                    </div>
                    <div className="flex-1 overflow-y-auto space-y-2 mb-2 p-1">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`p-2 rounded-lg max-w-[85%] text-sm ${msg.sender === 'user' ? 'bg-joy-primary text-white rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {loading && <div className="text-xs text-gray-400 italic ml-2">Joy is typing...</div>}
                    </div>
                    <div className="flex gap-2">
                        <input
                            className="flex-1 border rounded-full px-3 text-sm focus:outline-none focus:border-joy-primary"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                            placeholder="Ask Joy..."
                        />
                        <button onClick={sendMessage} className="text-joy-primary hover:text-blue-600 transition-colors"><Send size={20} /></button>
                    </div>
                </Card>
            )}
        </div>
    );
}
