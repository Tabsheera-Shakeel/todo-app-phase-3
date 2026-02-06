'use client';

import { useState, useEffect } from 'react';
import { X, Plus, Save, Type, AlignLeft } from 'lucide-react';
import { Task } from '@/lib/api';

interface TaskFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: { title: string; description: string }) => Promise<void>;
    initialData?: Task;
}

export default function TaskForm({ isOpen, onClose, onSubmit, initialData }: TaskFormProps) {
    const [formData, setFormData] = useState({ title: '', description: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (initialData) {
            setFormData({
                title: initialData.title,
                description: initialData.description || '',
            });
        } else {
            setFormData({ title: '', description: '' });
        }
    }, [initialData, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSubmit(formData);
            setFormData({ title: '', description: '' });
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10">
            <div
                className="absolute inset-0 bg-slate-900/10 backdrop-blur-md animate-in fade-in"
                onClick={onClose}
            />

            <div className="relative w-full max-w-xl bg-white rounded-[3rem] overflow-hidden border border-border shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] animate-in slide-in-from-bottom-5 duration-400 flex flex-col">
                <div className="flex items-center justify-between p-12 pb-8 border-b border-border bg-slate-50/50">
                    <div className="space-y-1.5">
                        <h2 className="heading-md font-black">
                            {initialData ? 'Update Outcome' : 'New Creation'}
                        </h2>
                        <p className="heading-xs opacity-60">
                            {initialData ? 'Refine your objectives' : 'Map out your next focus'}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="btn btn-icon btn-ghost p-3.5 hover:bg-slate-100"
                    >
                        <X size={26} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-12 pt-10 space-y-12">
                    <div className="space-y-5">
                        <div className="flex items-center gap-3 ml-1">
                            <Type className="text-primary w-5 h-5" />
                            <label className="heading-xs text-secondary">Objective Title</label>
                        </div>
                        <input
                            type="text"
                            required
                            autoFocus
                            className="input-premium py-5 font-black text-xl"
                            placeholder="Define your task..."
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    <div className="space-y-5">
                        <div className="flex items-center gap-3 ml-1">
                            <AlignLeft className="text-primary w-5 h-5" />
                            <label className="heading-xs text-secondary">Strategic Context</label>
                        </div>
                        <textarea
                            className="input-premium min-h-[180px] resize-none px-7 py-6 font-medium italic"
                            placeholder="Add depth to your task (optional)..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="pt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="order-2 sm:order-1 flex-1 btn btn-ghost py-5 text-xs"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="order-1 sm:order-2 flex-[2] btn btn-premium py-5 text-sm"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-3">
                                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                    Synchronizing...
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-3">
                                    {initialData ? <Save size={20} /> : <Plus size={20} />}
                                    {initialData ? 'Update Focus' : 'Start Working'}
                                </span>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
