'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { taskAPI, Task } from '@/lib/api';
import FilterBar from '@/components/FilterBar';
import TaskList from '@/components/TaskList';
import TaskForm from '@/components/TaskForm';
import ChatPanel from '@/components/ChatPanel';
import {
    LogOut,
    Plus,
    LayoutDashboard,
    CheckCircle2,
    Clock,
    ListTodo,
    User as UserIcon,
    Menu,
    X,
    Bell,
    Settings,
    Activity,
    Target,
    Layers,
    MessageSquare,
    Search
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const router = useRouter();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('Overview');
    const [isChatOpen, setIsChatOpen] = useState(false);

    // Filter & Sort state
    const [filter, setFilter] = useState('all');
    const [sortBy, setSortBy] = useState('created_at');
    const [search, setSearch] = useState('');

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        if (!token) {
            router.push('/login');
            return;
        }

        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        fetchTasks();
    }, [router, filter, sortBy, search]);

    const fetchTasks = async () => {
        try {
            const data = await taskAPI.getTasks(filter, sortBy, search);
            setTasks(data || []);
        } catch (err) {
            console.error('Failed to fetch tasks:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
        router.push('/login');
    };

    const handleCreateTask = async (data: { title: string; description: string }) => {
        try {
            if (editingTask) {
                await taskAPI.updateTask(editingTask.id, data);
            } else {
                await taskAPI.createTask(data);
            }
            setIsTaskFormOpen(false);
            setEditingTask(undefined);
            fetchTasks();
        } catch (err) {
            console.error('Failed to save task:', err);
        }
    };

    const handleToggleComplete = async (task: Task) => {
        try {
            await taskAPI.toggleComplete(task.id);
            fetchTasks();
        } catch (err) {
            console.error('Failed to toggle completion:', err);
        }
    };

    const handleEditTask = (task: Task) => {
        setEditingTask(task);
        setIsTaskFormOpen(true);
    };

    const handleDeleteTask = async (taskId: string) => {
        if (window.confirm('Delete this task?')) {
            try {
                await taskAPI.deleteTask(taskId);
                fetchTasks();
            } catch (err) {
                console.error('Failed to delete task:', err);
            }
        }
    };

    const stats = useMemo(() => {
        if (!tasks) return { total: 0, completed: 0, pending: 0, velocity: 0 };
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const pending = total - completed;
        const velocity = total > 0 ? Math.round((completed / total) * 100) : 0;
        return { total, completed, pending, velocity };
    }, [tasks]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-6">
                    <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                    <p className="heading-xs">Syncing workspace</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
            <div className="mesh-background" />

            {/* Sidebar */}
            <aside className="hidden lg:flex flex-col w-[300px] h-screen sticky top-0 bg-white border-r border-border z-50 flex-shrink-0">
                <div className="p-10 pb-12">
                    <Link href="/" className="inline-flex items-center gap-4 group">
                        <div className="w-12 h-12 rounded-[1.25rem] bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-105 transition-all duration-500">
                            <CheckCircle2 className="text-white w-7 h-7" />
                        </div>
                        <span className="text-3xl font-black tracking-tighter text-foreground leading-none">TodoFlow</span>
                    </Link>
                </div>

                <div className="px-8 mb-12">
                    <div className="bg-slate-50/50 p-7 rounded-[2rem] border border-border space-y-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                                <Target className="text-primary w-4.5 h-4.5" />
                                <span className="heading-xs text-secondary opacity-70">Focus Rate</span>
                            </div>
                            <span className="text-xs font-black text-foreground">{stats.velocity}%</span>
                        </div>
                        <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
                            <div className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" style={{ width: `${stats.velocity}%` }} />
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-5 space-y-1.5 overflow-y-auto">
                    <SidebarLink icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
                    <SidebarLink icon={<ListTodo size={20} />} label="My Tasks" active={activeTab === 'My Tasks'} onClick={() => setActiveTab('My Tasks')} />
                    <SidebarLink icon={<Activity size={20} />} label="Analytics" active={activeTab === 'Analytics'} onClick={() => setActiveTab('Analytics')} />
                    <SidebarLink icon={<Layers size={20} />} label="Folders" active={activeTab === 'Collections'} onClick={() => setActiveTab('Collections')} />
                    <div className="pt-6 mt-6 border-t border-border/60">
                        <SidebarLink icon={<Settings size={20} />} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
                    </div>
                </nav>

                <div className="p-8 mt-auto">
                    <div className="bg-slate-50 rounded-[2rem] p-6 border border-border">
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-12 h-12 rounded-[1rem] bg-white border border-border shadow-sm flex items-center justify-center">
                                <UserIcon className="text-primary w-6 h-6" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[13px] font-black text-foreground truncate">{user?.name || 'Member'}</p>
                                <p className="text-[10px] text-secondary truncate font-bold uppercase tracking-wider">{user?.email}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="btn btn-ghost w-full py-3.5 text-[10px] bg-white border border-border hover:btn-danger"
                        >
                            <LogOut size={16} />
                            Sign Out
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-h-screen flex flex-col relative z-30 min-w-0">
                <header className="h-24 flex items-center justify-between px-8 md:px-12 sticky top-0 z-40 backdrop-blur-md border-b border-border bg-background/80">
                    <div className="flex items-center gap-8">
                        <button className="lg:hidden p-3 bg-white rounded-2xl border border-border shadow-sm hover:bg-slate-50 transition-all" onClick={() => setIsSidebarOpen(true)}>
                            <Menu size={24} />
                        </button>
                        <div className="hidden lg:flex items-center gap-4">
                            <div className="w-1.5 h-8 bg-primary/20 rounded-full" />
                            <h1 className="heading-xs">Control Center</h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 md:gap-6">
                        <div className="hidden xl:flex items-center bg-white rounded-2xl px-6 py-3 border border-border focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/5 transition-all shadow-sm">
                            <Search size={18} className="text-secondary" />
                            <input type="text" placeholder="Search workspace..." className="bg-transparent border-none outline-none px-4 text-sm font-bold w-48" />
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="btn btn-icon btn-secondary bg-white">
                                <Bell size={20} />
                                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-primary rounded-full border-2 border-white" />
                            </button>

                            <button
                                onClick={() => setIsChatOpen(true)}
                                className="btn btn-secondary bg-primary/5 text-primary border-primary/10 hover:bg-primary/10"
                            >
                                <MessageSquare size={18} />
                                <span className="hidden lg:inline text-[11px]">AI Partner</span>
                            </button>

                            <button
                                onClick={() => { setEditingTask(undefined); setIsTaskFormOpen(true); }}
                                className="btn btn-primary px-8"
                            >
                                <Plus size={20} />
                                <span className="hidden sm:inline">New Task</span>
                            </button>
                        </div>
                    </div>
                </header>

                <div className="max-w-[1400px] mx-auto w-full p-8 md:p-14 lg:p-20 space-y-16 flex-1">
                    <div className="space-y-4 animate-in">
                        <div className="flex items-center gap-4 text-primary">
                            <div className="h-1 w-12 bg-primary/20 rounded-full" />
                            <span className="heading-xs">Current Session</span>
                        </div>
                        <h2 className="heading-xl">
                            Hi, <span className="text-gradient">{(user?.name || 'Member').split(' ')[0]}</span>
                        </h2>
                        <p className="text-xl text-secondary font-medium">
                            You have <span className="text-foreground font-black underline underline-offset-8 decoration-primary/30 decoration-4">{stats.pending}</span> outcomes to track today.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-10 animate-in">
                        <StatCard icon={<ListTodo className="text-primary" />} label="Engagement" value={stats.total} />
                        <StatCard icon={<CheckCircle2 className="text-success" />} label="Completion" value={stats.completed} />
                        <StatCard icon={<Clock className="text-secondary" />} label="In Queue" value={stats.pending} />
                    </div>

                    <div className="bg-white rounded-[3rem] border border-border shadow-2xl shadow-slate-200/50 animate-in overflow-hidden flex flex-col min-h-[700px]">
                        <div className="px-10 py-12 flex flex-col xl:flex-row xl:items-center justify-between gap-10 border-b border-border bg-slate-50/30">
                            <div>
                                <h3 className="heading-md font-black italic">Active Focus</h3>
                                <p className="heading-xs mt-2 opacity-60">Manage your daily priorities</p>
                            </div>
                            <FilterBar
                                filter={filter} setFilter={setFilter}
                                sortBy={sortBy} setSortBy={setSortBy}
                                search={search} setSearch={setSearch}
                            />
                        </div>

                        <div className="p-10 md:p-14 flex-1">
                            <TaskList
                                tasks={tasks}
                                onToggle={handleToggleComplete}
                                onEdit={handleEditTask}
                                onDelete={handleDeleteTask}
                            />
                        </div>
                    </div>
                </div>

                <footer className="mt-auto px-12 py-16 border-t border-border flex flex-col md:flex-row items-center justify-between gap-8 bg-white">
                    <div className="flex items-center gap-4">
                        <div className="w-9 h-9 rounded-xl bg-primary/5 flex items-center justify-center">
                            <CheckCircle2 size={16} className="text-primary/40" />
                        </div>
                        <span className="heading-xs opacity-40">TodoFlow Professional v1.2</span>
                    </div>
                    <div className="flex gap-12 heading-xs opacity-40">
                        <Link href="#" className="hover:text-primary transition-colors">Resources</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
                    </div>
                </footer>
            </main>

            {/* Mobile Sidebar */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[60] lg:hidden animate-in" onClick={() => setIsSidebarOpen(false)}>
                    <aside className="fixed top-0 left-0 bottom-0 w-[320px] bg-white p-12 flex flex-col gap-12 animate-in slide-in-from-left" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                                    <CheckCircle2 className="text-white w-6 h-6" />
                                </div>
                                <span className="text-2xl font-black">TodoFlow</span>
                            </div>
                            <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-secondary hover:text-foreground transition-colors"><X size={28} /></button>
                        </div>
                        <nav className="flex-1 space-y-3">
                            <SidebarLink icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'Overview'} onClick={() => { setActiveTab('Overview'); setIsSidebarOpen(false); }} />
                            <SidebarLink icon={<ListTodo size={20} />} label="My Tasks" active={activeTab === 'My Tasks'} onClick={() => { setActiveTab('My Tasks'); setIsSidebarOpen(false); }} />
                        </nav>
                        <button onClick={handleLogout} className="btn btn-danger w-full py-4.5 text-xs">
                            <LogOut size={20} />
                            Sign Out
                        </button>
                    </aside>
                </div>
            )}

            <TaskForm isOpen={isTaskFormOpen} onClose={() => setIsTaskFormOpen(false)} onSubmit={handleCreateTask} initialData={editingTask} />
            <ChatPanel isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} onTaskMutation={() => fetchTasks()} />
        </div>
    );
}

function SidebarLink({ icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-5 px-6 py-4.5 rounded-[1.25rem] transition-all duration-300 border ${active
                ? 'bg-primary text-white border-primary shadow-xl shadow-primary/20'
                : 'text-secondary hover:text-foreground hover:bg-slate-50 border-transparent'
                }`}
        >
            <span className={active ? 'scale-110' : 'opacity-60'}>{icon}</span>
            <span className={`heading-xs ${active ? 'text-white' : 'text-inherit'}`}>{label}</span>
        </button>
    );
}

function StatCard({ icon, label, value }: { icon: any, label: string, value: number }) {
    return (
        <div className="bg-white p-10 rounded-[2.5rem] border border-border shadow-sm flex items-center gap-10 group hover:border-primary/30 hover:shadow-2xl hover:shadow-slate-100/50 transition-all duration-500">
            <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center border border-border transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:shadow-lg">
                {icon}
            </div>
            <div>
                <p className="heading-xs text-secondary mb-2">{label}</p>
                <div className="flex items-center gap-2">
                    <p className="text-4xl font-black text-foreground tracking-tighter">{value}</p>
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                </div>
            </div>
        </div>
    );
}
