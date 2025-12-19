export type Priority = 'high' | 'medium' | 'low' | 'none'
export type Category = string

export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
  order: number // For custom drag-and-drop ordering
  priority: Priority
  dueDate: number | null // Unix timestamp
  categories: Category[] // Array of category names
}

export type SortType = 'date-newest' | 'date-oldest' | 'alphabetical' | 'completion' | 'custom' | 'priority' | 'due-date'

