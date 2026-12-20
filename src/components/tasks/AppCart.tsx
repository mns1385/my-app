import React, { useMemo, memo } from "react";
import { ListTodo, CheckCircle2, Clock, Loader2, TrendingUp, } from 'lucide-react';
import type { Task } from "../../service/api"; 

interface State {
    title: string;
    icon: React.ComponentType;
}

const types: Record<string, State> = {
    Total: { title: 'Total Tasks', icon: ListTodo},
    Completed: {title: 'Completed Tasks', icon: CheckCircle2},
    Pending: {title: 'Pending Tasks', icon: Clock},
    Progress: {title: 'In Progress Tasks', icon: Loader2},
    Percetage: {title: 'Completion Percentage', icon: TrendingUp}
}

interface AppCartProps {
  tasks: Task[];
  status?: string;
}

function AppCart({tasks, status}: AppCartProps) {
    const {title, icon: Icon} = types[status? status: 'Total']

    const totalTasks = useMemo(() => {
        if (!status) {
            return tasks.length
        }
        return tasks.filter((t) => t.status === status).length
    }, [tasks, status])

    const Percetage = useMemo(() => {
        if (tasks.length === 0) return 0;
        const completed = tasks.filter(t => t.status === 'Completed').length;
        return Math.round((completed / tasks.length) * 100);
    }, [tasks]);
    
    return (
        <div className={`p-2 border border-[var(--border-secondary)] text-[var(--text-primary)] bg-[var(--bg-primary)] hover:shadow-lg shadow-[var(--shadow-color)] rounded-xl transition-all w-full`}>
            <div className="flex items-center justify-center w-full gap-2 mb-2">
                <Icon/>
                <h1 className="text-md font-bold">
                    {title}
                </h1>
            </div>
            <h1 className="text-2xl font-bold text-center w-full">
                {status == 'Percetage'? Percetage + '%' : totalTasks}
            </h1>
        </div>
    );
}

export default memo(AppCart);