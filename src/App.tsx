import { useEffect, useState } from 'react'
import { Container, Heading, Box, VStack, Text, HStack, Button, Tabs } from '@chakra-ui/react'
import { toast } from 'sonner'
import { TodoInput } from './components/TodoInput'
import { TodoList } from './components/TodoList'
import { TodoFilters } from './components/TodoFilters'
import { TodoSearch } from './components/TodoSearch'
import { TodoSort } from './components/TodoSort'
import { TodoAnalytics } from './components/TodoAnalytics'
import { ThemeToggle } from './components/ThemeToggle'
import { DataManagement } from './components/DataManagement'
import { LoadingState } from './components/LoadingState'
import { useTodoStore } from './store/todoStore'
import type { Priority } from './types'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const {
    filter,
    searchQuery,
    sortType,
    selectedCategory,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    updateTodoPriority,
    updateTodoDueDate,
    updateTodoCategories,
    clearCompleted,
    setFilter,
    setSearchQuery,
    setSortType,
    setSelectedCategory,
    reorderTodos,
    undo,
    exportTodos,
    importTodos,
    getAllCategories,
    getCompletedCount,
    getTotalCount,
    getFilteredTodos,
    getAnalytics,
  } = useTodoStore()

  const completedCount = getCompletedCount()
  const totalCount = getTotalCount()
  const filteredTodos = getFilteredTodos()

  // Simulate loading state on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  const availableCategories = getAllCategories()
  const analytics = getAnalytics()

  // Wrapped actions with toast notifications
  const handleAddTodo = (text: string, priority?: Priority, dueDate?: number | null, categories?: string[]) => {
    addTodo(text, priority, dueDate, categories)
    toast.success('Todo added!', {
      action: {
        label: 'Undo',
        onClick: () => {
          undo()
          toast.info('Todo removed')
        },
      },
    })
  }

  const handleToggleTodo = (id: string) => {
    const todo = filteredTodos.find((t) => t.id === id)
    const wasCompleted = todo?.completed ?? false
    toggleTodo(id)
    toast.success(wasCompleted ? 'Todo marked as incomplete' : 'Todo completed!', {
      action: {
        label: 'Undo',
        onClick: () => {
          undo()
          toast.info('Change reverted')
        },
      },
    })
  }

  const handleDeleteTodo = (id: string) => {
    const todo = filteredTodos.find((t) => t.id === id)
    const todoText = todo?.text || 'Todo'
    deleteTodo(id)
    toast.success('Todo deleted', {
      action: {
        label: 'Undo',
        onClick: () => {
          undo()
          toast.info(`${todoText} restored`)
        },
      },
    })
  }

  const handleUpdateTodo = (id: string, text: string) => {
    updateTodo(id, text)
    toast.success('Todo updated!', {
      action: {
        label: 'Undo',
        onClick: () => {
          undo()
          toast.info('Change reverted')
        },
      },
    })
  }

  const handleClearCompleted = () => {
    const completedCount = getCompletedCount()
    clearCompleted()
    toast.success(`Cleared ${completedCount} completed ${completedCount === 1 ? 'todo' : 'todos'}`, {
      action: {
        label: 'Undo',
        onClick: () => {
          undo()
          toast.info('Todos restored')
        },
      },
    })
  }

  const handleReorder = (activeId: string, overId: string) => {
    reorderTodos(activeId, overId)
    toast.success('Todo reordered', {
      action: {
        label: 'Undo',
        onClick: () => {
          undo()
          toast.info('Order restored')
        },
      },
    })
  }

  const handleSortChange = (sort: typeof sortType) => {
    setSortType(sort)
    toast.info(`Sorted by ${sort.replace('-', ' ')}`)
  }

  const handleUpdatePriority = (id: string, priority: Priority) => {
    updateTodoPriority(id, priority)
    toast.success('Priority updated')
  }

  const handleUpdateDueDate = (id: string, dueDate: number | null) => {
    updateTodoDueDate(id, dueDate)
    toast.success('Due date updated')
  }

  const handleUpdateCategories = (id: string, categories: string[]) => {
    updateTodoCategories(id, categories)
    toast.success('Categories updated')
  }

  const handleExport = (format: 'json' | 'csv') => {
    return exportTodos(format)
  }

  const handleImport = (data: string, format: 'json' | 'csv') => {
    try {
      importTodos(data, format)
      toast.success('Todos imported successfully')
    } catch (error) {
      toast.error('Failed to import todos')
    }
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Focus search on Ctrl/Cmd + K
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        const searchInput = document.querySelector('input[placeholder="Search todos..."]') as HTMLInputElement
        searchInput?.focus()
      }
      // Focus add input on Ctrl/Cmd + N
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault()
        const addInput = document.querySelector('input[placeholder="What needs to be done?"]') as HTMLInputElement
        addInput?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  if (isLoading) {
    return (
      <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" py={12} px={4} bg="#000000">
        <Container maxW="3xl" w="100%">
          <LoadingState />
        </Container>
      </Box>
    )
  }

  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" py={12} px={4} bg="#000000">
      <Container maxW="3xl" w="100%">
        <VStack gap={8} align="stretch">
          {/* Header */}
          <HStack justify="space-between" align="center" mb={4}>
            <Box textAlign="center" flex="1">
              <Heading 
                size="3xl" 
                mb={3}
                fontWeight="800"
                color="#FFFFFF"
              >
                ✨ Todo App
              </Heading>
              <Text color="#CCCCCC" fontSize="lg" fontWeight="500">
                Organize your life, one task at a time
              </Text>
            </Box>
            <ThemeToggle />
          </HStack>

          {/* Input Card */}
          <Box
            p={6}
            borderRadius="2xl"
            bg="#E5E5E5"
            boxShadow="0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)"
            border="2px solid"
            borderColor="#000000"
          >
            <TodoInput onAdd={handleAddTodo} availableCategories={availableCategories} />
          </Box>

          {/* Search */}
          {totalCount > 0 && (
            <TodoSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          )}

          {/* Filters */}
          {totalCount > 0 && (
            <TodoFilters currentFilter={filter} onFilterChange={setFilter} />
          )}

          {/* Sort */}
          {totalCount > 0 && (
            <TodoSort currentSort={sortType} onSortChange={handleSortChange} />
          )}

          {/* Stats and Actions */}
          {totalCount > 0 && (
            <HStack justify="space-between" align="center" px={2}>
              <Box
                px={4}
                py={1.5}
                borderRadius="full"
                bg="#E5E5E5"
                color="#000000"
                fontSize="sm"
                fontWeight="600"
                border="1px solid"
                borderColor="#000000"
              >
                {completedCount} / {totalCount} completed
                {filteredTodos.length !== totalCount && (
                  <Text as="span" color="#666666" ml={2}>
                    ({filteredTodos.length} shown)
                  </Text>
                )}
              </Box>
              {completedCount > 0 && (
                <Button
                  size="sm"
                  bg="#000000"
                  color="#E5E5E5"
                  border="2px solid"
                  borderColor="#000000"
                  onClick={handleClearCompleted}
                  borderRadius="full"
                  fontWeight="600"
                  px={4}
                  py={2}
                  boxShadow="0 2px 4px rgba(0, 0, 0, 0.2)"
                  _hover={{
                    bg: '#E5E5E5',
                    color: '#000000',
                    borderColor: '#000000',
                    transform: 'translateY(-1px)',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
                  }}
                  _active={{
                    transform: 'translateY(0)',
                  }}
                  transition="all 0.2s"
                >
                  Clear Completed
                </Button>
              )}
            </HStack>
          )}

          {/* Category Filter */}
          {availableCategories.length > 0 && totalCount > 0 && (
            <HStack gap={2} flexWrap="wrap" justify="center">
              <Button
                size="sm"
                bg={selectedCategory === null ? '#000000' : '#E5E5E5'}
                color={selectedCategory === null ? '#E5E5E5' : '#000000'}
                border="2px solid"
                borderColor="#000000"
                borderRadius="full"
                onClick={() => setSelectedCategory(null)}
                _hover={{
                  bg: selectedCategory === null ? '#000000' : '#CCCCCC',
                }}
              >
                All Categories
              </Button>
              {availableCategories.map((category) => (
                <Button
                  key={category}
                  size="sm"
                  bg={selectedCategory === category ? '#000000' : '#E5E5E5'}
                  color={selectedCategory === category ? '#E5E5E5' : '#000000'}
                  border="2px solid"
                  borderColor="#000000"
                  borderRadius="full"
                  onClick={() => setSelectedCategory(category)}
                  _hover={{
                    bg: selectedCategory === category ? '#000000' : '#CCCCCC',
                  }}
                >
                  {category}
                </Button>
              ))}
            </HStack>
          )}

          {/* Tabs for Todos and Analytics */}
          <Tabs.Root defaultValue="todos">
            <Tabs.List>
              <Tabs.Trigger value="todos">Todos</Tabs.Trigger>
              <Tabs.Trigger value="analytics">Analytics</Tabs.Trigger>
              <Tabs.Trigger value="data">Data</Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="todos">
              <VStack gap={4} align="stretch">
                {/* Todo List */}
                <TodoList 
                  todos={filteredTodos} 
                  onToggle={handleToggleTodo} 
                  onDelete={handleDeleteTodo} 
                  onUpdate={handleUpdateTodo}
                  onReorder={handleReorder}
                  onUpdatePriority={handleUpdatePriority}
                  onUpdateDueDate={handleUpdateDueDate}
                  onUpdateCategories={handleUpdateCategories}
                />
              </VStack>
            </Tabs.Content>
            <Tabs.Content value="analytics">
              <TodoAnalytics analytics={analytics} />
            </Tabs.Content>
            <Tabs.Content value="data">
              <DataManagement onExport={handleExport} onImport={handleImport} />
            </Tabs.Content>
          </Tabs.Root>
        </VStack>
      </Container>
    </Box>
  )
}

export default App
