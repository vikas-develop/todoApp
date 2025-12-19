import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Todo, SortType, Priority, Category } from '../types'

export type FilterType = 'all' | 'active' | 'completed'

interface TodoStore {
  todos: Todo[]
  filter: FilterType
  searchQuery: string
  sortType: SortType
  selectedCategory: Category | null
  previousState: Todo[] | null // For undo functionality
  addTodo: (text: string, priority?: Priority, dueDate?: number | null, categories?: Category[]) => void
  toggleTodo: (id: string) => void
  deleteTodo: (id: string) => void
  updateTodo: (id: string, text: string) => void
  updateTodoPriority: (id: string, priority: Priority) => void
  updateTodoDueDate: (id: string, dueDate: number | null) => void
  updateTodoCategories: (id: string, categories: Category[]) => void
  clearCompleted: () => void
  setFilter: (filter: FilterType) => void
  setSearchQuery: (query: string) => void
  setSortType: (sortType: SortType) => void
  setSelectedCategory: (category: Category | null) => void
  reorderTodos: (activeId: string, overId: string) => void
  undo: () => void
  exportTodos: (format: 'json' | 'csv') => string
  importTodos: (data: string, format: 'json' | 'csv') => void
  getAllCategories: () => Category[]
  getCompletedCount: () => number
  getTotalCount: () => number
  getFilteredTodos: () => Todo[]
  getAnalytics: () => {
    completionPercentage: number
    overdueCount: number
    highPriorityCount: number
    todayCount: number
    thisWeekCount: number
    categoryStats: Record<Category, number>
  }
}

// Helper function to save state for undo
const saveStateForUndo = (currentTodos: Todo[]) => {
  return JSON.parse(JSON.stringify(currentTodos))
}

// Helper function to get max order value
const getMaxOrder = (todos: Todo[]) => {
  if (todos.length === 0) return 0
  return Math.max(...todos.map((todo) => todo.order ?? 0))
}

export const useTodoStore = create<TodoStore>()(
  persist(
    (set, get) => ({
      todos: [],
      filter: 'all' as FilterType,
      searchQuery: '',
      sortType: 'custom' as SortType,
      selectedCategory: null,
      previousState: null,

      addTodo: (text: string, priority: Priority = 'none', dueDate: number | null = null, categories: Category[] = []) => {
        const state = get()
        const newTodo: Todo = {
          id: crypto.randomUUID(),
          text,
          completed: false,
          createdAt: Date.now(),
          order: getMaxOrder(state.todos) + 1,
          priority,
          dueDate,
          categories,
        }
        set((state) => ({
          previousState: saveStateForUndo(state.todos),
          todos: [...state.todos, newTodo],
        }))
      },

      toggleTodo: (id: string) => {
        set((state) => {
          const updatedTodos = state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          )
          return {
            previousState: saveStateForUndo(state.todos),
            todos: updatedTodos,
          }
        })
      },

      deleteTodo: (id: string) => {
        set((state) => ({
          previousState: saveStateForUndo(state.todos),
          todos: state.todos.filter((todo) => todo.id !== id),
        }))
      },

      updateTodo: (id: string, text: string) => {
        set((state) => {
          const updatedTodos = state.todos.map((todo) =>
            todo.id === id ? { ...todo, text: text.trim() } : todo
          )
          return {
            previousState: saveStateForUndo(state.todos),
            todos: updatedTodos,
          }
        })
      },

      updateTodoPriority: (id: string, priority: Priority) => {
        set((state) => {
          const updatedTodos = state.todos.map((todo) =>
            todo.id === id ? { ...todo, priority } : todo
          )
          return {
            previousState: saveStateForUndo(state.todos),
            todos: updatedTodos,
          }
        })
      },

      updateTodoDueDate: (id: string, dueDate: number | null) => {
        set((state) => {
          const updatedTodos = state.todos.map((todo) =>
            todo.id === id ? { ...todo, dueDate } : todo
          )
          return {
            previousState: saveStateForUndo(state.todos),
            todos: updatedTodos,
          }
        })
      },

      updateTodoCategories: (id: string, categories: Category[]) => {
        set((state) => {
          const updatedTodos = state.todos.map((todo) =>
            todo.id === id ? { ...todo, categories } : todo
          )
          return {
            previousState: saveStateForUndo(state.todos),
            todos: updatedTodos,
          }
        })
      },

      clearCompleted: () => {
        set((state) => ({
          previousState: saveStateForUndo(state.todos),
          todos: state.todos.filter((todo) => !todo.completed),
        }))
      },

      setFilter: (filter: FilterType) => {
        set({ filter })
      },

      setSearchQuery: (query: string) => {
        set({ searchQuery: query })
      },

      setSortType: (sortType: SortType) => {
        set({ sortType })
      },

      setSelectedCategory: (category: Category | null) => {
        set({ selectedCategory: category })
      },

      reorderTodos: (activeId: string, overId: string) => {
        set((state) => {
          const todos = [...state.todos]
          const activeIndex = todos.findIndex((todo) => todo.id === activeId)
          const overIndex = todos.findIndex((todo) => todo.id === overId)

          if (activeIndex === -1 || overIndex === -1) return state

          const [movedTodo] = todos.splice(activeIndex, 1)
          todos.splice(overIndex, 0, movedTodo)

          // Update order values
          const updatedTodos = todos.map((todo, index) => ({
            ...todo,
            order: index + 1,
          }))

          return {
            previousState: saveStateForUndo(state.todos),
            todos: updatedTodos,
            sortType: 'custom' as SortType, // Switch to custom when manually reordering
          }
        })
      },

      undo: () => {
        const state = get()
        if (state.previousState) {
          set({
            todos: state.previousState,
            previousState: null,
          })
        }
      },

      getCompletedCount: () => {
        return get().todos.filter((todo) => todo.completed).length
      },

      getTotalCount: () => {
        return get().todos.length
      },

      getAllCategories: () => {
        const todos = get().todos
        const categorySet = new Set<Category>()
        todos.forEach((todo) => {
          todo.categories?.forEach((cat) => categorySet.add(cat))
        })
        return Array.from(categorySet).sort()
      },

      exportTodos: (format: 'json' | 'csv') => {
        const todos = get().todos
        if (format === 'json') {
          return JSON.stringify(todos, null, 2)
        } else {
          // CSV format
          const rows = todos.map((todo) => [
            todo.id,
            `"${todo.text.replace(/"/g, '""')}"`,
            todo.completed ? 'Yes' : 'No',
            todo.priority || 'none',
            todo.dueDate ? new Date(todo.dueDate).toISOString() : '',
            todo.categories?.join('; ') || '',
            new Date(todo.createdAt).toISOString(),
          ])
          const headers = ['ID', 'Text', 'Completed', 'Priority', 'Due Date', 'Categories', 'Created At']
          return [headers.join(','), ...rows.map((row) => row.join(','))].join('\n')
        }
      },

      importTodos: (data: string, format: 'json' | 'csv') => {
        try {
          let importedTodos: Todo[] = []
          if (format === 'json') {
            importedTodos = JSON.parse(data)
          } else {
            // CSV parsing (simplified)
            const lines = data.split('\n')
            // Skip header line
            for (let i = 1; i < lines.length; i++) {
              if (!lines[i].trim()) continue
              const values = lines[i].split(',')
              // Basic CSV parsing - would need more robust parsing for production
              importedTodos.push({
                id: crypto.randomUUID(),
                text: values[1]?.replace(/^"|"$/g, '').replace(/""/g, '"') || '',
                completed: values[2] === 'Yes',
                priority: (values[3] as Priority) || 'none',
                dueDate: values[4] ? new Date(values[4]).getTime() : null,
                categories: values[5] ? values[5].split(';').map((c) => c.trim()) : [],
                createdAt: values[6] ? new Date(values[6]).getTime() : Date.now(),
                order: i,
              })
            }
          }
          set((state) => ({
            previousState: saveStateForUndo(state.todos),
            todos: [...state.todos, ...importedTodos],
          }))
        } catch (error) {
          console.error('Import error:', error)
          throw new Error('Failed to import todos')
        }
      },

      getFilteredTodos: () => {
        const { todos, filter, searchQuery, sortType, selectedCategory } = get()
        let filtered = [...todos]

        // Apply filter
        if (filter === 'active') {
          filtered = filtered.filter((todo) => !todo.completed)
        } else if (filter === 'completed') {
          filtered = filtered.filter((todo) => todo.completed)
        }

        // Apply category filter
        if (selectedCategory) {
          filtered = filtered.filter((todo) =>
            todo.categories?.includes(selectedCategory)
          )
        }

        // Apply search
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase()
          filtered = filtered.filter((todo) =>
            todo.text.toLowerCase().includes(query)
          )
        }

        // Apply sorting
        if (sortType === 'date-newest') {
          filtered.sort((a, b) => b.createdAt - a.createdAt)
        } else if (sortType === 'date-oldest') {
          filtered.sort((a, b) => a.createdAt - b.createdAt)
        } else if (sortType === 'alphabetical') {
          filtered.sort((a, b) => a.text.localeCompare(b.text))
        } else if (sortType === 'completion') {
          filtered.sort((a, b) => {
            if (a.completed === b.completed) return 0
            return a.completed ? 1 : -1
          })
        } else if (sortType === 'priority') {
          const priorityOrder: Record<Priority, number> = { high: 3, medium: 2, low: 1, none: 0 }
          filtered.sort((a, b) => priorityOrder[b.priority || 'none'] - priorityOrder[a.priority || 'none'])
        } else if (sortType === 'due-date') {
          filtered.sort((a, b) => {
            if (!a.dueDate && !b.dueDate) return 0
            if (!a.dueDate) return 1
            if (!b.dueDate) return -1
            return a.dueDate - b.dueDate
          })
        } else if (sortType === 'custom') {
          filtered.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        }

        return filtered
      },

      getAnalytics: () => {
        const todos = get().todos
        const total = todos.length
        const completed = todos.filter((t) => t.completed).length
        const now = Date.now()
        const today = new Date().setHours(0, 0, 0, 0)
        const weekAgo = today - 7 * 24 * 60 * 60 * 1000

        const overdueCount = todos.filter(
          (t) => !t.completed && t.dueDate && t.dueDate < now
        ).length

        const highPriorityCount = todos.filter(
          (t) => !t.completed && t.priority === 'high'
        ).length

        const todayCount = todos.filter(
          (t) => t.dueDate && t.dueDate >= today && t.dueDate < today + 24 * 60 * 60 * 1000
        ).length

        const thisWeekCount = todos.filter(
          (t) => t.dueDate && t.dueDate >= weekAgo && t.dueDate < today + 7 * 24 * 60 * 60 * 1000
        ).length

        const categoryStats: Record<Category, number> = {}
        todos.forEach((todo) => {
          todo.categories?.forEach((cat) => {
            categoryStats[cat] = (categoryStats[cat] || 0) + 1
          })
        })

        return {
          completionPercentage: total > 0 ? Math.round((completed / total) * 100) : 0,
          overdueCount,
          highPriorityCount,
          todayCount,
          thisWeekCount,
          categoryStats,
        }
      },
    }),
    {
      name: 'todo-storage', // localStorage key
      partialize: (state) => ({ 
        todos: state.todos,
        sortType: state.sortType,
      }), // Persist todos and sortType
      migrate: (persistedState: any) => {
        // Migrate todos to ensure they have all required fields
        if (persistedState?.todos && Array.isArray(persistedState.todos)) {
          persistedState.todos = persistedState.todos.map((todo: Todo, index: number) => ({
            ...todo,
            order: todo.order ?? index + 1,
            priority: todo.priority ?? 'none',
            dueDate: todo.dueDate ?? null,
            categories: todo.categories ?? [],
          }))
        }
        return persistedState
      },
    }
  )
)

