import { createContext, useEffect, useState} from 'react'
import type {ReactNode} from 'react'

interface ThemeContextType {
  theme: string
  toggleTheme: () => void
}

interface ThemeProviderProps {
    children: ReactNode
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export default function ThemeProvider({children}: ThemeProviderProps) {
    const [theme, setTheme] = useState<string>(() => {
        const themeSaved = localStorage.getItem('theme');
        return themeSaved || 'light';
    });

    useEffect(() => {
        document.getElementById('root')?.classList.remove('light', 'dark');
        document.getElementById('root')?.classList.add(theme);

        localStorage.setItem('theme', theme);
    }, [theme])

    const toggleTheme = () => {
        setTheme((prev) => (prev == 'dark'? 'light': 'dark'));
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}