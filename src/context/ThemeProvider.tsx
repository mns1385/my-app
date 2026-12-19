import { createContext, useEffect, useState} from 'react'
import type {ReactNode} from 'react'

interface ThemeContextType {
  theme: string
  toggleTheme: () => void
}

interface ThemeProviderProps {
    children: ReactNode
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export default function ThemeProvider({children}: ThemeProviderProps) {
    const [theme, setTheme] = useState<string>('dark');

    const toggleTheme = () => {
        setTheme(theme == 'dark'? 'light': 'dark')
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}