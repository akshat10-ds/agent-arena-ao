import type { Column as ColumnType, Task } from '../types'
import { Card } from './Card'

const COLUMN_LABELS: Record<ColumnType, string> = {
  'todo': 'To Do',
  'in-progress': 'In Progress',
  'done': 'Done',
}

const COLUMN_COLORS: Record<ColumnType, string> = {
  'todo': 'bg-blue-50 border-blue-200',
  'in-progress': 'bg-yellow-50 border-yellow-200',
  'done': 'bg-green-50 border-green-200',
}

export function Column({ column, tasks }: { column: ColumnType; tasks: Task[] }) {
  return (
    <div className={`flex flex-col rounded-xl border p-4 min-h-[300px] ${COLUMN_COLORS[column]}`}>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-700">{COLUMN_LABELS[column]}</h2>
        <span className="text-xs text-gray-500 bg-white rounded-full px-2 py-0.5">{tasks.length}</span>
      </div>
      <div className="flex flex-col gap-2">
        {tasks.map((task) => (
          <Card key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}
