import { useState, useEffect } from 'react'

export default function useTheme() {
    const [theme, setTheme] = useState(() => {
        // 1. Revisar localStorage
        if (localStorage.getItem('theme') === 'dark') {
            return 'dark'
        }
        // 2. O revisar preferencia del sistema
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark'
        }
        return 'light'
    })

    useEffect(() => {
        const root = window.document.documentElement
        
        if (theme === 'dark') {
            root.classList.add('dark')
            localStorage.setItem('theme', 'dark')
        } else {
            root.classList.remove('dark')
            localStorage.setItem('theme', 'light')
        }
    }, [theme])

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark')
    }

    return { theme, toggleTheme }
}