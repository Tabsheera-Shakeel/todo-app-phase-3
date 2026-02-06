'use client';

import { useState, useEffect, useRef } from 'react';
import { chatAPI, ChatMessage } from '@/lib/api';
import { Bot, User, X, Send, Sparkles, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChatPanelProps {
    isOpen: boolean;
    onClose: () => void;
    onTaskMutation: () => void;
}

export default function ChatPanel({ isOpen, onClose, onTaskMutation }: ChatPanelProps) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [currentResponse, setCurrentResponse] = useState('');
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            fetchHistory();
        }
    }, [isOpen]);

    useEffect(() => {
        scrollToBottom();
    }, [messages, currentResponse]);

    const fetchHistory = async () => {
        try {
            const history = await chatAPI.getHistory();
            setMessages(history);
        } catch (err) {
            console.error('Failed to fetch chat history:', err);
        }
    };

    const handleSend = async () => {
        const textContent = inputValue.trim();
        if (!textContent || isTyping) return;

        setInputValue('');
        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: textContent,
            timestamp: new Date().toISOString()
        };

        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);
        setCurrentResponse('');

        try {
            const token = localStorage.getItem('access_token');
            const API_URL = process.env.NEXT_PUBLIC_API_URL;
            if (!API_URL) {
                console.error('NEXT_PUBLIC_API_URL is not set');
                return;
            }

            const response = await fetch(`${API_URL}/api/chat/stream?message=${encodeURIComponent(textContent)}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.body) throw new Error('No response body');

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let assistantContent = '';
            let needsSync = false;

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value);
                const lines = chunk.split('\n');

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const data = line.slice(6).trim();
                        if (data === '[DONE]') break;

                        try {
                            const parsed = JSON.parse(data);
                            if (parsed.type === 'text') {
                                assistantContent += parsed.content;
                                setCurrentResponse(assistantContent);
                            } else if (parsed.type === 'tool_call') {
                                needsSync = true;
                            }
                        } catch (e) {
                            // Ignore parse errors from partial chunks
                        }
                    }
                }
            }

            const assistantMsg: ChatMessage = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: assistantContent,
                timestamp: new Date().toISOString()
            };

            setMessages(prev => [...prev, assistantMsg]);
            setCurrentResponse('');

            if (needsSync) {
                onTaskMutation();
            }
        } catch (err) {
            console.error('Failed to send message:', err);
            setMessages(prev => [...prev, {
                id: 'error',
                role: 'assistant',
                content: "I'm sorry, I encountered an error. Please check your connection and try again.",
                timestamp: new Date().toISOString()
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-[480px] bg-white border-l border-border z-[100] flex flex-col shadow-2xl shadow-slate-200"
        >
            {/* Header */}
            <div className="p-8 border-b border-border flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-5">
                    <div className="relative">
                        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                            <Bot className="text-white w-8 h-8" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success border-4 border-white rounded-full" />
                    </div>
                    <div>
                        <h3 className="text-lg font-black text-foreground tracking-tight flex items-center gap-2">
                            TodoFlow AI
                            <Sparkles className="w-4 h-4 text-primary" />
                        </h3>
                        <p className="heading-xs opacity-60">Active Intelligence</p>
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="btn btn-icon btn-ghost p-3.5 hover:bg-slate-100"
                >
                    <X size={24} />
                </button>
            </div>

            {/* Message List */}
            <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-4`}
                        >
                            {msg.role !== 'user' && (
                                <div className="w-9 h-9 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center flex-shrink-0 mb-1">
                                    <Bot className="w-5 h-5 text-primary" />
                                </div>
                            )}
                            <div className="max-w-[85%]">
                                <div className={`
                                    px-5 py-4 rounded-2xl text-[15px] leading-relaxed font-semibold
                                    ${msg.role === 'user'
                                        ? 'bg-primary text-white rounded-br-none shadow-lg shadow-primary/20'
                                        : 'bg-slate-50 text-foreground border border-border rounded-bl-none'}
                                `}>
                                    {msg.content}
                                </div>
                                <span className={`heading-xs mt-2 block px-1 opacity-50 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </motion.div>
                    ))}

                    {currentResponse && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex justify-start items-end gap-4"
                        >
                            <div className="w-9 h-9 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center flex-shrink-0 mb-1">
                                <Bot className="w-5 h-5 text-primary" />
                            </div>
                            <div className="max-w-[85%]">
                                <div className="px-5 py-4 rounded-2xl text-[15px] leading-relaxed bg-slate-50 text-foreground border border-border rounded-bl-none font-semibold">
                                    {currentResponse}
                                    <span className="inline-block w-1.5 h-4 ml-1 bg-primary animate-pulse align-middle" />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {isTyping && !currentResponse && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center gap-3 text-secondary px-14"
                        >
                            <span className="flex gap-1.5">
                                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" />
                            </span>
                            <span className="heading-xs opacity-50">Flow Processing</span>
                        </motion.div>
                    )}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-8 bg-slate-50 border-t border-border">
                <div className="relative group">
                    <textarea
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Delegate a task..."
                        className="w-full bg-white text-foreground text-sm rounded-[1.5rem] px-6 py-5 pr-16 border border-border focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all duration-300 outline-none resize-none min-h-[70px] max-h-[160px] font-bold shadow-sm"
                        rows={1}
                    />
                    <div className="absolute top-4.5 right-4.5">
                        <button
                            onClick={handleSend}
                            disabled={!inputValue.trim() || isTyping}
                            className={`btn btn-icon rounded-2xl transition-all duration-300 ${inputValue.trim() && !isTyping
                                ? 'bg-primary text-white hover:bg-primary-hover shadow-lg shadow-primary/20 active:scale-90'
                                : 'bg-slate-100 text-secondary cursor-not-allowed'
                                }`}
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </div>
                <div className="mt-4 flex items-center justify-between px-1">
                    <div className="flex items-center gap-2 heading-xs opacity-40">
                        <Command size={14} />
                        <span>Enter to send</span>
                    </div>
                    <div className="flex items-center gap-2 heading-xs opacity-40">
                        <Sparkles size={14} />
                        <span>Todo Assistant</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
