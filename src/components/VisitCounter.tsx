import { User } from "../types"

type VisitCounterProps = {
    visitors: User['visitors']
}

export default function VisitCounter({ visitors }: VisitCounterProps) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-sm rounded-lg p-6 border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center gap-2">
      <p className="text-gray-500 dark:text-gray-300 font-medium uppercase text-xs tracking-wider">
        Visitas Totales
      </p>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-black text-slate-800 dark:text-white">
            {visitors}
        </span>
        <span className="text-gray-400 dark:text-gray-200 text-sm">personas</span>
      </div>
    </div>
  )
}