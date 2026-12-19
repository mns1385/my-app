import { createContext, useState} from 'react'

const themeContext = createContext();

export default function ThemeProvider({children}) {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme(theme == 'dark'? 'light': 'dark')
    }

    return ( 
        <themeContext value={[theme, toggleTheme()]}>
            {children}
        </themeContext>
    );
}