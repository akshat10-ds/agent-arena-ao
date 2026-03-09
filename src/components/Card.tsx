import type { Task } from '../types'
import { useTaskStore } from '../store/taskStore'

export function Card({ task }: { task: Task }) {
  const { deleteTask } = useTaskStore()

  return (
    <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm text-gray-800">{task.title}</p>
        <button
          onClick={() => deleteTask(task.id)}
          className="text-gray-400 hover:text-red-500 text-xs shrink-0 cursor-pointer"
          aria-label="Delete task"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
