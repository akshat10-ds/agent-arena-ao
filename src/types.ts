export type Column = 'todo' | 'in-progress' | 'done'

export interface Task {
  id: string
  title: string
  column: Column
  createdAt: number
}
