import { create } from 'zustand'
import type { Task, Column } from '../types'

interface TaskStore {
  tasks: Task[]
  addTask: (title: string) => void
  moveTask: (id: string, column: Column) => void
  deleteTask: (id: string) => void
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  addTask: (title) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        { id: crypto.randomUUID(), title, column: 'todo', createdAt: Date.now() },
      ],
    })),
  moveTask: (id, column) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, column } : t)),
    })),
  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    })),
}))
