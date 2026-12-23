import { memo, useState } from 'react';
import { CheckCircle2, Clock, Circle, Loader2, Edit2, Trash2, Calendar, ListStart, AlertTriangle, AlertCircle, Info} from 'lucide-react';
import type { Task } from '../../service/api';
import AppForm from './AppForm';

interface AppItemProps {
    task: Task;
    loadingToggleStatus: boolean;
    loadingEdit: boolean;
    loadingDelete: boolean;
    onEdit: (id: string, task: Task) => void;
    onDelete: (id: string) => void;
    onToggleStatus: (id: string) => void;
}

const statusTask = {
    'Pending': {icon: Clock, style: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30'},
    'Progress': {icon: Loader2, style: 'text-blue-500 bg-blue-500/10 border-blue-500/30'},
    'Completed': {icon: CheckCircle2, style: 'text-green-500 bg-green-500/10 border-green-500/30'}
}

const priorityTask = {
    'Low': {icon: Info, style: 'text-gray-500 bg-gray-500/10 border-gray-500/30'},
    'Medium': {icon: AlertCircle, style: 'text-orange-500 bg-orange-500/10 border-orange-500/30'},
    'High': {icon: AlertTriangle, style: 'text-red-500 bg-red-500/10 border-red-500/30'}
}

function AppItems({ task, loadingToggleStatus, loadingEdit, loadingDelete, onEdit, onDelete, onToggleStatus }: AppItemProps) {
    const [showConfirm, setShowConfirm] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const StatusIcon = statusTask[task.status].icon;
    const PriorityIcon = priorityTask[task.priority].icon;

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

    return (
        <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl p-4 hover:shadow-lg transition-all group mt-1">
            
            <div className="flex items-center justify-between mb-3">
                
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${statusTask[task.status].style}`}>
                    <StatusIcon size={14} className={task.status === 'Progress' ? 'animate-spin' : ''} />
                    {task.status}
                </div>

                <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${priorityTask[task.priority].style}`}>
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
        
                <button disabled={loadingToggleStatus} onClick={() => onToggleStatus(task.id)}
                className="flex-1 flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-colors text-sm">
                    {loadingToggleStatus? (
                        <Loader2 className='animate-spin' size={16}/>
                    ) : (
                        <>
                            {task.status === 'Completed' ? (
                                <>
                                    <Circle size={16} />
                                    <span>Reopen</span>
                                </>
                            ) : (
                                <>
                                    { task.status == 'Pending'? (
                                        <>
                                            <ListStart size={16}/>
                                            <span>Start</span>
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle2 size={16} />
                                            <span>Complete</span>
                                        </>
                                    )}
                                </>
                            )}
                        </>
                    )}
                </button>

    
                <button disabled={loadingEdit} onClick={() => setShowForm(true)}
                className="flex items-center justify-center p-2 rounded-lg bg-[var(--bg-secondary)] hover:bg-blue-500/10 hover:text-blue-500 text-[var(--text-primary)] transition-colors">
                    <Edit2 size={16}/>
                </button>

                <button onClick={() => setShowConfirm(true)}
                className="flex items-center justify-center p-2 rounded-lg bg-[var(--bg-secondary)] hover:bg-red-500/10 hover:text-red-500 text-[var(--text-primary)] transition-colors">
                    <Trash2 size={16} />
                </button>
            </div>

            {showForm && (
                <AppForm item={task} onEdit={(id, task) => {onEdit(id, task); if (!loadingEdit) setShowForm(false)}} onClose={() => setShowForm(false)} loading={loadingEdit}/>
            )}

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
                            <button disabled={loadingDelete} onClick={() => {onDelete(task.id); if (!loadingDelete) setShowConfirm(false)}}
                            className="flex-1 py-2 px-3 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors text-sm">
                                {loadingDelete? (
                                    <Loader2 size={16} className='animate-spin'/>
                                ): (
                                    <span>Delete</span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default memo(AppItems);