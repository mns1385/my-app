import { createContext, useState} from 'react'
import type {ReactNode} from 'react'

interface ThemeContextType {
  theme: string
  toggleTheme: () => void
}

interface ThemeProviderProps {
    children: ReactNode
}

const themeContext = createContext<ThemeContextType | undefined>(undefined)

export default function ThemeProvider({children}: ThemeProviderProps) {
    const [theme, setTheme] = useState<string>('light');

    const toggleTheme = () => {
        setTheme(theme == 'dark'? 'light': 'dark')
    }

    return (
        <themeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </themeContext.Provider>
    );
}