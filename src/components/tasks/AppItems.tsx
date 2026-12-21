import { memo, useReducer, useState } from 'react';
import { CheckCircle2, Clock, Circle, Loader2, Edit2, Trash2, Calendar, AlertTriangle, AlertCircle, Info} from 'lucide-react';
import type { Task, actions } from '../../service/api';
import {updateTask, deleteTask} from '../../service/api'

interface AppItemProps {
    task: Task;
    onChange: () => void
}

const STATUS_ICONS = {
  'Pending': Clock,
  'Progress': Loader2,
  'Completed': CheckCircle2,
};

const STATUS_STYLES = {
  'Pending': 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30',
  'Progress': 'text-blue-500 bg-blue-500/10 border-blue-500/30',
  'Completed': 'text-green-500 bg-green-500/10 border-green-500/30',
};

const PRIORITY_ICONS = {
  'Low': Info,
  'Medium': AlertCircle,
  'High': AlertTriangle,
};

const PRIORITY_STYLES = {
  'Low': 'text-gray-500 bg-gray-500/10 border-gray-500/30',
  'Medium': 'text-orange-500 bg-orange-500/10 border-orange-500/30',
  'High': 'text-red-500 bg-red-500/10 border-red-500/30',
};

async function reducerTask (task: Task, action: actions) {
    const [cpyTask, setCpyTask] = useState<Task>(task)

    switch (action.type) {
        case 'Delete':
            await deleteTask(action.payLoad);
            break;
        case 'setStatus':
            setCpyTask({status: action.payLoad});
            await updateTask({})
    }
}

function AppItems({ task, onChange }: AppItemProps) {
    const [showConfirm, setShowConfirm] = useState(false);
    const StatusIcon = STATUS_ICONS[task.status];
    const PriorityIcon = PRIORITY_ICONS[task.priority];


    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const isOverdue = () => {
        if (task.status === 'Completed') return false;
        const dueDate = new Date(task.dueDate);
        const today = new Date();
        return dueDate < today;
    };

    const [stateTask, pathTask] = useReducer(reducerTask, [task]);

    return (
        <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-4 hover:shadow-lg transition-all group mt-1">
            
            <div className="flex items-center justify-between mb-3">
                
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${STATUS_STYLES[task.status]}`}>
                    <StatusIcon size={14} className={task.status === 'Progress' ? 'animate-spin' : ''} />
                    {task.status}
                </div>

                <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}>
                    <PriorityIcon size={14} />
                    {task.priority}
                </div>
            </div>

      
            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 line-clamp-2">
                {task.title}
            </h3>

      
            <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-3">
                {task.description || 'No description'}
            </p>

      
            <div className={`flex items-center gap-2 text-xs mb-4 ${isOverdue() ? 'text-red-500 font-medium' : 'text-[var(--text-tertiary)]'}`}>
                <Calendar size={14} />
                <span>
                    Due: {formatDate(task.dueDate)}
                    {isOverdue() && ' (Overdue!)'}
                </span>
            </div>

      
            <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-color)]">
        
                <button 
                className="flex-1 flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-colors text-sm">
                    
                    {task.status === 'Completed' ? (
                        <>
                            <Circle size={16} />
                            <span>Reopen</span>
                        </>
                    ) : (
                        <>
                            <CheckCircle2 size={16} />
                            <span>Complete</span>
                        </>
                    )}
                </button>

    
                <button 
                className="flex items-center justify-center p-2 rounded-lg bg-[var(--bg-secondary)] hover:bg-blue-500/10 hover:text-blue-500 text-[var(--text-primary)] transition-colors">
                    <Edit2 size={16} />
                </button>

                <button onClick={() => setShowConfirm(true)}
                className="flex items-center justify-center p-2 rounded-lg bg-[var(--bg-secondary)] hover:bg-red-500/10 hover:text-red-500 text-[var(--text-primary)] transition-colors">
                    <Trash2 size={16} />
                </button>
            </div>

            {showConfirm && (
                <div className="absolute inset-0 bg-[var(--bg-primary)]/95 backdrop-blur-sm rounded-xl flex items-center justify-center p-4 z-10">
                    <div className="text-center">
                        <AlertTriangle className="mx-auto text-red-500 mb-2" size={32} />
                        <p className="text-[var(--text-primary)] font-medium mb-3">
                            Delete this task?
                        </p>
                        <div className="flex gap-2">
                        
                            <button onClick={() => setShowConfirm(false)}
                            className="flex-1 py-2 px-3 rounded-lg bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors text-sm">
                                Cancel
                            </button>
                            <button onClick={() => setShowConfirm(false)}
                            className="flex-1 py-2 px-3 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors text-sm">
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default memo(AppItems);