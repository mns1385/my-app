import { LayoutDashboard, RefreshCw, PlusCircle, LoaderCircle } from 'lucide-react'
import { useCallback, useEffect, useReducer, useState } from 'react';
import {addTask, deleteTask, fetchTasks, updateTask} from '../service/api'
import type { Task, actions } from '../service/api';
import AppCart from './tasks/AppCart';
import AppFilter from './tasks/AppFilter';
import AppItems from './tasks/AppItems';
import AppAddTask from './tasks/AppAddTask';

export default function AppTask() {
    const [tasks, pathTasks] = useReducer(reducerTasks, []);
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [tasksFiltered, setTasksFiltered] = useState<Task[]>([]);
    const [showFormAdd, setShowFormAdd] = useState(false);
    
    const [loadingToggleStatus, setLoadingToggleStatus] = useState(false);
    const [loadingEdit, setLoadingEdit] = useState(false);
    const [loadingDelete, setLoadingDelete] = useState(false);
    const [loadingAdd, setLoadingAdd] = useState(false)
    
    const [notife, setNotife] = useState('');

    async function loadTask() {
        try {
            setLoading(true);
            setError('');
                
            const data = await fetchTasks();
            pathTasks({type: 'setTasks', payload: data})
        } catch (err: unknown) {
            const message = err instanceof Error? err.message : 'Failed to load tasks';
            setError(message);
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        async function loadTask() {
            try {
                setLoading(true);
                setError('');
                
                const data = await fetchTasks();
                pathTasks({type: 'setTasks', payload: data})
            } catch (err: unknown) {
                const message = err instanceof Error? err.message : 'Failed to load tasks';
                setError(message);
            } finally {
                setLoading(false)
            }
        }

        loadTask()
    }, [])

    const handleFiltered = useCallback((tasks: Task[]) => {
        setTasksFiltered(tasks);
    }, [])

    function reducerTasks(tasks: Task[], action: actions) {
        switch (action.type) {
            case 'addTask':
                return [...tasks, action.payload];

            case 'onEdit':
                return tasks.map(task => task.id === action.payload.id ? action.payload : task);

            case 'onDelete':
                return tasks.filter(task => task.id !== action.payload);

            case 'onToggleStatus':
                return tasks.map(task => {
                    if (task.id !== action.payload) return task;
                    const nextStatus: Record<string, string> = {
                        'Pending': 'Progress',
                        'Progress': 'Completed',
                        'Completed': 'Pending',
                    }
                
                    return { ...task, status: nextStatus[task.status] };
                });

            case 'setTasks':
                return action.payload;

            default:
                return tasks;
        }
    }

    async function handlerAddTask(task: Task) {
        try {
            setLoadingAdd(true)

            const response = await addTask(task)
            if (response) {
                pathTasks({type: 'addTask', payload: response})
                setNotife(`The new task with ID #${response.id} Added!`)
            }
        } catch (err: unknown) {
            const message = err instanceof Error? err.message : 'Failed to add new task!';
            setNotife(message)
        } finally {
            setLoadingAdd(false)
            setTimeout(() => {
                setNotife('')
            }, 3000)
        }
    }

    async function handlerEditTask(id: string, task: Task) {
        try {
            setLoadingEdit(true)

            const response = await updateTask(id, task)
            if (response) {
                pathTasks({type: 'onEdit', payload: task})
                setNotife(`The task with ID #${task.id} updated`)
            }

        } catch (err: unknown) {
            const message = err instanceof Error? err.message : 'Failed to edit task!';
            setNotife(message)

        } finally {
            setLoadingEdit(false)
            setTimeout(() => {
                setNotife('')
            }, 3000);
        }
    }

    async function handlerDeleteTask(id: string) {
        try {
            setLoadingDelete(true)

            await deleteTask(id);
            pathTasks({type: 'onDelete', payload: id})
            setNotife(`The task with ID #${id} deleted`)
        } catch (err: unknown) {
            const message = err instanceof Error? err.message : 'Failed to edit task!';
            setNotife(message)
        } finally {
            setLoadingDelete(false)
            setTimeout(() => {
                setNotife('')
            }, 3000)
        }
    }

    async function handlerToggleStatus(id: string) {
        try {
            setLoadingToggleStatus(true)

            const task = tasks.find(t => t.id === id)
            if (task) {
                const nextStatus = task.status === 'Completed' ? 'Pending' : 
                task.status === 'Pending' ? 'Progress' : 'Completed';
                const response = await updateTask(id, { ...task, status: nextStatus });

                if (response) {
                    pathTasks({type: 'onToggleStatus', payload: id})
                    setNotife(`The task with ID #${id} toggle status to ${nextStatus}`)
                }
            }
        } catch (err: unknown) {
            const message = err instanceof Error? err.message : 'Failed to edit task!';
            setNotife(message)
        } finally {
            setLoadingToggleStatus(false)
            setTimeout(() => {
                setNotife('')
            }, 3000)
        }
    }

    return (
        <div className="w-full min-h-screen rounded-xl hover:shadow-md p-4 border mt-4 bg-[var(--bg-secondary)] border-[var(--border-color)] transition-all">

            {/*Header */}
            <div className="flex items-center justify-between">

                {/*Left */}
                <div className="flex items-center justify-center gap-3">
                    <div className="flex items-center text-white justify-center bg-gradient-to-br from-blue-600 to-purple-500 rounded-full p-3">
                        <LayoutDashboard size={30}/>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-[var(--text-primary)]">
                            Task Managment
                        </h1>
                        <p className='text-md text-[var(--text-tertiary)]'>
                            Creating, changing the status of, and deleting tasks
                        </p>
                    </div>
                </div>

                {/*Right */}
                <div className='flex items-center justify-center gap-4'>
                    <button onClick={loadTask} 
                    className='flex items-center justify-center p-2 bg-[var(--bg-tertiary)] rounded-md text-[var(--text-primary)] hover: transition-colors'>
                        <RefreshCw size={20} className={loading? 'animate-spin': ''}/>
                    </button>
                    <button onClick={() => setShowFormAdd(true)} 
                    className='flex items-center justify-center gap-2 bg-red-500 text-white text-md py-2 px-3 rounded-md hover:bg-red-600 transition-colors'>
                        New
                        <span>
                            <PlusCircle size={20}/>
                        </span>
                    </button>

                    {showFormAdd && (
                        <AppAddTask loading={loadingAdd} onClose={() => setShowFormAdd(false)} onAdd={(task: Task) => {handlerAddTask(task); if (!loadingAdd) setShowFormAdd(false)}}/>
                    )}
                </div>
            </div>

            {/*Carts */}
            {!loading?
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 mt-5'>
                <AppCart tasks={tasks} status=''/>
                <AppCart tasks={tasks} status='Completed'/>
                <AppCart tasks={tasks} status='Pending'/>
                <AppCart tasks={tasks} status='Progress'/>
                <AppCart tasks={tasks} status='Percetage'/>
            </div>
            :
            <div className='flex items-center justify-center text-[var(--text-secondary)] p-2 w-full'>
                <LoaderCircle size={30}/>
            </div>
            }

            {/*Filter & Search */}
            <div className='w-full mt-4'>
                <AppFilter tasks={tasks} setTasksFiltered={handleFiltered}/>
            </div>

            {/*List Tasks*/}
            {error == ''? (
               <div className='grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-1'>
                    {tasksFiltered.map((task) => (
                        <AppItems task={task}
                        loadingToggleStatus={loadingToggleStatus}
                        loadingEdit={loadingEdit}
                        loadingDelete={loadingDelete}
                        onToggleStatus={(id) => handlerToggleStatus(id)}
                        onEdit={(id, task) => handlerEditTask(id, task)}
                        onDelete={(id) => handlerDeleteTask(id)}/>
                    ))}
               </div>
            ) : (
                <p className="text-center text-gray-500 py-8">
                    {error}
                </p>
            )}
        </div>
    );
}