import { VStack, Text, Box } from '@chakra-ui/react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { TodoItem } from './TodoItem'
import type { Todo } from '../types'
import { motion, AnimatePresence } from 'framer-motion'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, text: string) => void
  onReorder: (activeId: string, overId: string) => void
  onUpdatePriority?: (id: string, priority: import('../types').Priority) => void
  onUpdateDueDate?: (id: string, dueDate: number | null) => void
  onUpdateCategories?: (id: string, categories: string[]) => void
}

export function TodoList({ 
  todos, 
  onToggle, 
  onDelete, 
  onUpdate, 
  onReorder,
  onUpdatePriority,
  onUpdateDueDate,
  onUpdateCategories,
}: TodoListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      onReorder(active.id as string, over.id as string)
    }
  }

  if (todos.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Box
          textAlign="center"
          py={16}
          px={4}
          borderRadius="2xl"
          bg="#E5E5E5"
          border="2px dashed"
          borderColor="#000000"
        >
          <Text 
            color="#666666" 
            fontSize="xl" 
            fontWeight="500"
            mb={2}
          >
            📝 No tasks found
          </Text>
          <Text color="#999999" fontSize="sm">
            Try adjusting your filters or add a new task!
          </Text>
        </Box>
      </motion.div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={todos.map((todo) => todo.id)} strategy={verticalListSortingStrategy}>
        <VStack gap={3} align="stretch">
          <AnimatePresence mode="popLayout">
            {todos.map((todo, index) => (
              <motion.div
                key={todo.id}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100, transition: { duration: 0.2 } }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
                  ease: 'easeOut',
                }}
                layout
              >
                <TodoItem
                  todo={todo}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                  onUpdatePriority={onUpdatePriority}
                  onUpdateDueDate={onUpdateDueDate}
                  onUpdateCategories={onUpdateCategories}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </VStack>
      </SortableContext>
    </DndContext>
  )
}
