import { useEffect, useReducer, useRef, useState, useCallback } from 'react';
import type {Task} from '../../service/api'
import { X, Save, Loader2 } from 'lucide-react';

interface AppFormProps {
    item: Task
    loading: boolean
    onClose: () => void
    onEdit: (id: string, task: Task) => void
}

interface ActionTask {
    type: 'setTitle' | 'setDescription' | 'setPriority' | 'setDueDate'
    payload: string
}

const PRIORITY_OPTIONS = [
    { value: 'Low', label: 'Low', color: 'text-gray-500' },
    { value: 'Medium', label: 'Medium', color: 'text-orange-500' },
    { value: 'High', label: 'High', color: 'text-red-500' },
]

function reducerTask(task: Task, action: ActionTask) {
    switch (action.type) {
        case 'setTitle':
            return {
                ...task,
                title: action.payload
            }

        case 'setDescription':
            return {
                ...task,
                description: action.payload
            }

        case 'setPriority':
            return {
                ...task,
                priority: action.payload
            }
        
        case 'setDueDate':
            return {
                ...task,
                dueDate: action.payload
            }

        default: 
            return task
    }
}

export default function AppForm({item, loading, onClose, onEdit}: AppFormProps) {
    const [task, pathTask] = useReducer(reducerTask, item)
    const titleInputRef = useRef<HTMLInputElement>(null);
    const descriptionInputRef = useRef<HTMLTextAreaElement>(null);
    const dueDateInputRef = useRef<HTMLInputElement>(null);
    
    const [errorTitle, setErrorTitle] = useState('')
    const [errorDescription, setErrorDescription] = useState('')
    const [errorDueDate, setErrorDueDate] = useState('')

    useEffect(() => {
        titleInputRef.current?.focus()
    }, [])

    const validateForm = useCallback((): boolean => {
        let isValid = true;

        setErrorTitle('');
        setErrorDescription('');
        setErrorDueDate('');

        if (!task.title.trim()) {
            setErrorTitle('The title is required!');
            isValid = false;
        } else if (task.title.trim().length < 3) {
            setErrorTitle('Title must be at least 3 characters!');
            isValid = false;
        }

        if (!task.description.trim()) {
            setErrorDescription('The description is required!');
            isValid = false;
        } else if (task.description.trim().length < 10) {
            setErrorDescription('Description must be at least 10 characters!');
            isValid = false;
        }

        if (!task.dueDate) {
            setErrorDueDate('The due date is required!');
            isValid = false;
        } else {
            const dueDate = new Date(task.dueDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
        
            if (dueDate < today) {
                setErrorDueDate('Due date cannot be in the past!');
                isValid = false;
            }
        }

        return isValid;
    }, [task]);

    const handlerSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            if (errorTitle) {
                titleInputRef.current?.focus();
            } else if (errorDescription) {
                descriptionInputRef.current?.focus();
            } else if (errorDueDate) {
                dueDateInputRef.current?.focus();
        }
        return;
      }

      onEdit(item.id, task);
    },
    [validateForm, onEdit, item.id, task, errorTitle, errorDescription, errorDueDate]
  );

    return (
        <div className="absolute inset-0 bg-[var(--bg-primary)]/95 backdrop-blur-sm rounded-xl flex items-center justify-center p-4 z-10">
            <div className="w-full max-w-md mx-auto p-6 bg-[var(--bg-secondary)] backdrop-blur-md rounded-2xl border border-[var(--border-color)] shadow-xl">
                
                {/* Header */}
                <div className="flex items-center justify-between mb-4 border-b border-[var(--border-color)] pb-3">
                    <h1 className="text-lg font-bold text-[var(--accent-primary)]">
                        Edit Task
                    </h1>
                    
                    <button onClick={() => onClose()} disabled={loading}
                    className="p-1 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] transition-colors disabled:opacity-50">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={(e) => handlerSubmit(e)} className="space-y-4">
                    
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                            Title <span className="text-red-500">*</span>
                        </label>
                        <input ref={titleInputRef} type="text" value={task.title} disabled={loading}
                        onChange={(e) => pathTask({type: 'setTitle', payload: e.target.value})}
                        className={`w-full px-3 py-2 rounded-lg border bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-all disabled:opacity-50 
                        ${errorTitle? 'border-red-500 focus:ring-red-500' : 'border-[var(--border-color)]'}`}
                        placeholder="Enter task title..."/>
                        
                        {errorTitle && (
                            <p className="mt-1 text-xs text-red-500">{errorTitle}</p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                            Description <span className="text-red-500">*</span>
                        </label>
                        <textarea ref={descriptionInputRef} value={task.description} onChange={(e) => pathTask({type: 'setDescription', payload: e.target.value})}
                        disabled={loading} rows={3}
                        className={`w-full px-3 py-2 rounded-lg border bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-all resize-none disabled:opacity-50 ${
                        errorDescription? 'border-red-500 focus:ring-red-500' : 'border-[var(--border-color)]'}`}
                        placeholder="Enter task description..."/>
                        
                        {errorDescription && (
                            <p className="mt-1 text-xs text-red-500">{errorDescription}</p>
                        )}
                    </div>

                    {/* Priority & Due Date */}
                    <div className="grid grid-cols-2 gap-3">
                        {/* Priority */}
                        <div>
                            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                                Priority
                            </label>
                            <select value={task.priority} onChange={(e) => pathTask({type: 'setPriority', payload: e.target.value})}
                            disabled={loading}
                            className="w-full px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-all disabled:opacity-50 appearance-none cursor-pointer">
                            
                                {PRIORITY_OPTIONS.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Due Date */}
                        <div>
                            <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                                Due Date <span className="text-red-500">*</span>
                            </label>
                            <input type="date" ref={dueDateInputRef} value={task.dueDate} onChange={(e) => pathTask({type: 'setDueDate', payload: e.target.value})}
                            disabled={loading}
                            className={`w-full px-3 py-2 rounded-lg border bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] transition-all disabled:opacity-50`}/>
                        
                            {errorDueDate && (
                                <p className="mt-1 text-xs text-red-500">
                                    {errorDueDate}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Status (Read-only) */}
                    <div>
                        <label className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                            Status
                        </label>
                        <div className="px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-tertiary)] text-[var(--text-secondary)] text-sm">
                            {task.status}
                            <span className="ml-2 text-xs">(Use toggle button to change)</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-3 border-t border-[var(--border-color)]">
                        
                        <button type="button" onClick={() => onClose()} disabled={loading}
                        className="flex-1 py-2 px-4 rounded-lg bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:bg-[var(--bg-primary)] transition-colors disabled:opacity-50 font-medium">
                            Cancel
                        </button>
                        
                        <button type="submit" disabled={loading}
                        className="flex-1 py-2 px-4 rounded-lg bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-hover)] transition-colors disabled:opacity-50 font-medium flex items-center justify-center gap-2">
                            {loading ? (
                                <>
                                    <Loader2 size={16} className="animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save size={16} />
                                    Save Changes
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}