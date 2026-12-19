import { useMemo } from "react";
import { ListTodo, CheckCircle2, Clock, Loader2, TrendingUp, } from 'lucide-react';

interface typeTask {
    status: string
}

interface Task {
  id: string;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  status: "Pending" | "In Progress" | "Completed";
  dueDate: string;
  creationDate: string;
}

interface AppCartProps {
  tasks: Task[];
}

const types = {
    Total: {style: 'text-blue-500 border-blue-400 bg-blue-200', title: 'Total Tasks', icon: ListTodo},
    Completed: {style: 'text-green-500 border-green-400 bg-green-200', title: 'Completed Tasks', icon: CheckCircle2},
    Pending: {style: 'text-orange-500 border-orange-400 bg-orange-200', title: 'Pending Tasks', icon: Clock},
    Progress: {style: 'text-red-500 border-red-400 bg-red-200', title: 'In Progress Tasks', icon: Loader2},
    Percetage: {style: 'text-purple-500 border-purple-400 bg-purple-200', title: 'Completion Percentage', icon: TrendingUp}
}

export default function AppCart({tasks}: AppCartProps, {status}: typeTask) {
    const totalTasks = useMemo(() => {
        if (!status) {
            return tasks.length
        }
        return tasks.length
    }, [tasks])
    
    return (
        <div className="p-2">
            <div></div>
            <h1>
                {totalTasks}
            </h1>
        </div>
    );
}