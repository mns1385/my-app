import { useContext } from "react";
import { ThemeContext } from "./context/ThemeProvider";
import AppTask from "./components/AppTask";
import { Sun, Moon } from 'lucide-react';

export default function App() {
    const tContext = useContext(ThemeContext)

    return (
        <div className="w-full min-h-screen p-2 md:p-4 lg:p-6 bg-[var(--bg-primary)] transition-all">
            <div className="flex items-center justify-center gap-4 w-max">
                <h1 className="text-3xl font-bold text-[var(--text-primary)]">
                    Dashboard
                </h1>

                <button onClick={tContext?.toggleTheme}
                className="flex items-center justify-center text-[var(--text-primary)]">
                    <span>
                        {tContext?.theme == 'light'? <Sun size={30}/>: <Moon size={30}/>}
                    </span>
                </button>
            </div>

            <AppTask/>
        </div>
    );
}