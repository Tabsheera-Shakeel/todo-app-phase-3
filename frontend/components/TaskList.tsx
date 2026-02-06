'use client';

import { Task } from '@/lib/api';
import { CheckCircle2, Circle, Edit2, Trash2, Clock, Calendar } from 'lucide-react';

interface TaskListProps {
    tasks: Task[];
    onToggle: (task: Task) => void;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
}

export default function TaskList({ tasks, onToggle, onEdit, onDelete }: TaskListProps) {
    if (tasks.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center animate-in">
                <div className="w-24 h-24 rounded-[2.5rem] bg-slate-50 flex items-center justify-center mb-8 border border-border shadow-inner">
                    <CheckCircle2 className="text-primary/10 w-12 h-12" />
                </div>
                <h3 className="heading-md font-black italic mb-3">Clear Workspace</h3>
                <p className="text-secondary font-medium max-w-xs text-sm">
                    No active tasks. Start a new focus session or engage the AI assistant.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            {tasks.map((task) => (
                <div
                    key={task.id}
                    className="group flex items-center gap-6 p-6 rounded-[1.75rem] border border-border bg-white hover:border-primary/20 hover:shadow-2xl hover:shadow-slate-100/50 transition-all duration-500"
                >
                    {/* Checkbox Container */}
                    <div className="flex-shrink-0 flex items-center justify-center">
                        <button
                            onClick={() => onToggle(task)}
                            className={`transition-all duration-300 active:scale-90 ${task.completed ? 'text-primary' : 'text-slate-300 hover:text-primary'}`}
                            aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
                        >
                            {task.completed ? (
                                <CheckCircle2 className="w-10 h-10" />
                            ) : (
                                <Circle className="w-10 h-10" />
                            )}
                        </button>
                    </div>

                    {/* Content Container */}
                    <div className="flex-1 min-w-0 flex flex-col justify-center gap-1.5">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                            <h3 className={`text-lg font-black tracking-tight transition-all duration-500 ${task.completed ? 'text-secondary/40 line-through' : 'text-foreground'}`}>
                                {task.title}
                            </h3>
                            {task.completed && (
                                <span className="heading-xs bg-primary/5 text-primary px-3 py-1 rounded-full border border-primary/10">
                                    Done
                                </span>
                            )}
                        </div>

                        {task.description && (
                            <p className="text-sm text-secondary line-clamp-1 font-medium italic leading-relaxed opacity-70">
                                {task.description}
                            </p>
                        )}

                        <div className="flex items-center gap-5 mt-1.5">
                            <div className="flex items-center gap-2 heading-xs opacity-50">
                                <Clock size={14} />
                                <span>{new Date(task.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <div className="w-1 h-1 bg-slate-200 rounded-full" />
                            <div className="flex items-center gap-2 heading-xs opacity-50">
                                <Calendar size={14} />
                                <span>{new Date(task.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 ml-auto">
                        <button
                            onClick={() => onEdit(task)}
                            className="btn btn-icon btn-ghost p-3 hover:bg-primary/5 hover:text-primary"
                            title="Edit Objective"
                        >
                            <Edit2 size={20} />
                        </button>
                        <button
                            onClick={() => onDelete(task.id)}
                            className="btn btn-icon btn-ghost p-3 hover:btn-danger"
                            title="Delete Task"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
