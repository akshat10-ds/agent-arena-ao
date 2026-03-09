import { describe, it, expect, beforeEach } from 'vitest'
import { useTaskStore } from './taskStore'

describe('taskStore', () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] })
  })

  it('adds a task to the todo column', () => {
    useTaskStore.getState().addTask('Test task')
    const tasks = useTaskStore.getState().tasks
    expect(tasks).toHaveLength(1)
    expect(tasks[0].title).toBe('Test task')
    expect(tasks[0].column).toBe('todo')
  })

  it('moves a task to a different column', () => {
    useTaskStore.getState().addTask('Test task')
    const taskId = useTaskStore.getState().tasks[0].id
    useTaskStore.getState().moveTask(taskId, 'in-progress')
    expect(useTaskStore.getState().tasks[0].column).toBe('in-progress')
  })

  it('deletes a task', () => {
    useTaskStore.getState().addTask('Test task')
    const taskId = useTaskStore.getState().tasks[0].id
    useTaskStore.getState().deleteTask(taskId)
    expect(useTaskStore.getState().tasks).toHaveLength(0)
  })
})
