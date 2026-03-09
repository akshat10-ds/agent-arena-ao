import { useTaskStore } from '../store/taskStore'
import { Column } from './Column'
import { AddTaskForm } from './AddTaskForm'
import type { Column as ColumnType } from '../types'

const COLUMNS: ColumnType[] = ['todo', 'in-progress', 'done']

export function Board() {
  const { tasks } = useTaskStore()

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Task Board</h1>
        <div className="mb-6">
          <AddTaskForm />
        </div>
        <div className="grid grid-cols-3 gap-4">
          {COLUMNS.map((column) => (
            <Column
              key={column}
              column={column}
              tasks={tasks.filter((t) => t.column === column)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
