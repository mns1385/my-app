import type {Task} from '../../service/api'
import { useState, useCallback, useMemo, useEffect } from 'react'
import { Filter, X, Search, ArrowUpDown } from 'lucide-react'
interface TaskReturn {
    tasks: Task[]
    setTasksFiltered: (tasks: Task[]) => void
}

const STATUS_OPTIONS = ['All', 'Pending', 'In Progress', 'Completed'];
const PRIORITY_OPTIONS = ['All', 'Low', 'Medium', 'High'];
const SORT_OPTIONS = [
  { value: 'creationDate', label: 'Creation Date' },
  { value: 'dueDate', label: 'Due Date' },
  { value: 'priority', label: 'Priority' },
  { value: 'title', label: 'Title (A-Z)' },
];

export default function AppFilter({tasks, setTasksFiltered}: TaskReturn) {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');
    const [sortBy, setSortBy] = useState('creationDate');

    const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
    }, [setSearchQuery]);

    const handleStatusChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        setStatusFilter(e.target.value);
    }, [setStatusFilter]);

    const handlePriorityChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        setPriorityFilter(e.target.value);
    }, [setPriorityFilter]);

    const handleSortChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        setSortBy(e.target.value);
    }, [setSortBy]);

    const clearFilters = useCallback(() => {
        setSearchQuery('');
        setStatusFilter('All');
        setPriorityFilter('All');
        setSortBy('creationDate');
    }, [setSearchQuery, setStatusFilter, setPriorityFilter, setSortBy]);

    const hasActiveFilters = searchQuery !== '' || statusFilter !== 'All' || priorityFilter !== 'All' || sortBy !== 'creationDate';

    const filteredTasks = useMemo(() => {
        let result = [...tasks];

        if (searchQuery) {
            result = result.filter((task) => task.title.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        if (statusFilter !== 'All') {
            result = result.filter((task) => task.status === statusFilter);
        }

        if (priorityFilter !== 'All') {
            result = result.filter((task) => task.priority === priorityFilter);
        }

        result.sort((a, b) => {
            if (sortBy === 'priority') {
                const order = { High: 3, Medium: 2, Low: 1 };
                return order[b.priority] - order[a.priority];
            }

            if (sortBy === 'title') {
                return a.title.localeCompare(b.title);
            }

            return new Date(b[sortBy as keyof Task]).getTime() - new Date(a[sortBy as keyof Task]).getTime();
        });

        return result;
    }, [tasks, searchQuery, statusFilter, priorityFilter, sortBy]);

    useEffect(() => {
        setTasksFiltered(filteredTasks);
    }, [filteredTasks, setTasksFiltered]);

    return (
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-xl p-4 mb-4">
            
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Filter size={18} className="text-[var(--text-secondary)]" />
                    <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                        Filter & Search
                    </h2>
                </div>

                {hasActiveFilters && (
                    <button onClick={clearFilters}
                    className="flex items-center gap-1 text-sm text-[var(--text-secondary)] hover:text-[var(--danger)] transition-colors">
                        <X size={14} />
                        Clear All
                    </button>
                )}
            </div>

    
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {/*Search */}
                <div className="relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"/>
                    
                    <input type="text" value={searchQuery} onChange={handleSearchChange} placeholder="Search by title..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"/>
                </div>

                {/* Status */}
                <div className="relative">
                    <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
                
                    <select value={statusFilter} onChange={handleStatusChange}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] appearance-none cursor-pointer">
            
                        {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                                {status === 'All' ? 'All Statuses' : status}
                            </option>
                        ))}
                    </select>
                </div>

                {/*Priority */}
                <div className="relative">
                    <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
                    
                    <select value={priorityFilter} onChange={handlePriorityChange}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] appearance-none cursor-pointer">
                        
                        {PRIORITY_OPTIONS.map((priority) => (
                            <option key={priority} value={priority}>
                                {priority === 'All' ? 'All Priorities' : priority}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Sort */}
                <div className="relative">
                    <ArrowUpDown size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
                    
                    <select value={sortBy} onChange={handleSortChange}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] appearance-none cursor-pointer">
                        
                        {SORT_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                Sort: {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}