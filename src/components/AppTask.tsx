import { LayoutDashboard, RefreshCw, PlusCircle } from 'lucide-react'

export default function AppTask() {
    return (
        <div className="w-full min-h-screen rounded-xl hover:shadow-md p-4 border mt-4 bg-gray-100 border-gray-300">

            {/*Header */}
            <div className="flex items-center justify-between">

                {/*Left */}
                <div className="flex items-center justify-center gap-3">
                    <div className="flex items-center text-white justify-center bg-gradient-to-br from-blue-600 to-purple-500 rounded-full p-3">
                        <LayoutDashboard size={30}/>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold">
                            Task Managment
                        </h1>
                        <p className='text-md text-gray-500'>
                            Creating, changing the status of, and deleting tasks
                        </p>
                    </div>
                </div>

                {/*Right */}
                <div className='flex items-center justify-center gap-4'>
                    <button className='flex items-center justify-center p-2 bg-gray-400 rounded-md text-white hover:bg-gray-500 transition-colors'>
                        <RefreshCw size={20}/>
                    </button>
                    <button className='flex items-center justify-center gap-2 bg-red-500 text-white text-md py-2 px-3 rounded-md hover:bg-red-600 transition-colors'>
                        New
                        <span>
                            <PlusCircle size={20}/>
                        </span>
                    </button>
                </div>
            </div>

            <div className='flex items-center justify-center gap-3 p-4'>
                
            </div>
        </div>
    );
}