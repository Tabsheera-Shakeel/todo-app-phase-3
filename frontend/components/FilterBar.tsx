'use client';

import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { useEffect, useState } from 'react';

interface FilterBarProps {
    filter: string;
    setFilter: (filter: string) => void;
    sortBy: string;
    setSortBy: (sort: string) => void;
    search: string;
    setSearch: (search: string) => void;
}

export default function FilterBar({
    filter, setFilter, sortBy, setSortBy, search, setSearch
}: FilterBarProps) {
    const [localSearch, setLocalSearch] = useState(search);

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(localSearch);
        }, 300);

        return () => clearTimeout(timer);
    }, [localSearch, setSearch]);

    return (
        <div className="flex flex-col lg:flex-row lg:items-center gap-5 w-full lg:w-auto">
            {/* Search Input */}
            <div className="flex items-center gap-4 bg-white border border-border rounded-2xl px-6 py-2.5 min-w-[320px] focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/5 transition-all group shadow-sm">
                <Search size={18} className="text-secondary group-focus-within:text-primary transition-colors flex-shrink-0" />
                <input
                    type="text"
                    placeholder="Search workspace..."
                    className="w-full bg-transparent py-1.5 text-sm text-foreground placeholder-secondary/50 focus:outline-none font-bold"
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                />
            </div>

            <div className="flex items-center gap-4">
                {/* Status Filter */}
                <div className="flex items-center gap-3 bg-white border border-border rounded-2xl px-6 py-2.5 hover:bg-slate-50 transition-all cursor-pointer group shadow-sm">
                    <Filter className="w-4 h-4 text-secondary transition-colors group-hover:text-primary" />
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="bg-transparent py-1 heading-xs text-secondary group-hover:text-foreground outline-none cursor-pointer"
                    >
                        <option value="all">Status</option>
                        <option value="pending">Todo</option>
                        <option value="completed">Done</option>
                    </select>
                </div>

                {/* Sort Order */}
                <div className="flex items-center gap-3 bg-white border border-border rounded-2xl px-6 py-2.5 hover:bg-slate-50 transition-all cursor-pointer group shadow-sm">
                    <ArrowUpDown className="w-4 h-4 text-secondary transition-colors group-hover:text-primary" />
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-transparent py-1 heading-xs text-secondary group-hover:text-foreground outline-none cursor-pointer"
                    >
                        <option value="created_at">Recent</option>
                        <option value="updated_at">Edited</option>
                        <option value="title">A-Z</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
