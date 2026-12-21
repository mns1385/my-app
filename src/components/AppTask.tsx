import { LayoutDashboard, RefreshCw, PlusCircle, LoaderCircle } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react';
import {fetchTasks} from '../service/api'
import type { Task } from '../service/api';
import AppCart from './tasks/AppCart';
import AppFilter from './tasks/AppFilter';
import AppItems from './tasks/AppItems';

export default function AppTask() {
    const [tasks, setTasks] = useState<Task[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [tasksFiltered, setTasksFiltered] = useState<Task[]>([])

    async function loadTask() {
        try {
            setLoading(true);
            setError('');
                
            const data = await fetchTasks();
            setTasks(data);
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
                setTasks(data);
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
                    <button className='flex items-center justify-center gap-2 bg-red-500 text-white text-md py-2 px-3 rounded-md hover:bg-red-600 transition-colors'>
                        New
                        <span>
                            <PlusCircle size={20}/>
                        </span>
                    </button>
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
               <>
                {tasksFiltered.map((task) => (
                    <AppItems task={task} onChange={loadTask}/>
                ))}
               </>
            ) : (
                <p className="text-center text-gray-500 py-8">
                    {error}
                </p>
            )}
        </div>
    );
}