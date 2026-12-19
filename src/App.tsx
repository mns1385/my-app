import { useContext } from "react";
import { ThemeContext } from "./context/ThemeProvider";
import AppTask from "./components/AppTask";

export default function App() {
    const theme = useContext(ThemeContext)

    return (
        <div className={`w-full min-h-screen ${theme?.theme} p-2 md:p-4 lg:p-6`}>
            <h1 className="text-3xl font-bold"> 
                Dashboard
            </h1>

            <AppTask/>
        </div>
    );
}