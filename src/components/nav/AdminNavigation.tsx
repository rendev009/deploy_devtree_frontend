import { useQueryClient } from '@tanstack/react-query'
import ThemeSwitcher from '../ThemeSwitcher'

export default function AdminNavigation() {
    const queryClient = useQueryClient()

    const logout = () => {
        localStorage.removeItem('AUTH_TOKEN')
        queryClient.invalidateQueries({queryKey: ['user']})
    }
    return (
        <div className='flex gap-2 items-center'>

            <ThemeSwitcher />
            
            <button
                className=" bg-lime-500 p-2 text-slate-800 dark:text-white uppercase font-black text-xs rounded-lg cursor-pointer"
                onClick={logout}
            >
                Cerrar Sesión
            </button>
        </div>
        
    )
}
