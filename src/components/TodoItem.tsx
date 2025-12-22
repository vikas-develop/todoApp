import { useState } from 'react'
import { Checkbox, HStack, IconButton, Text, Box, Input, VStack } from '@chakra-ui/react'
import { MdDelete, MdEdit, MdCheck, MdClose, MdDragIndicator } from 'react-icons/md'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { motion } from 'framer-motion'
import { PriorityIndicator } from './PriorityIndicator'
import { DueDatePicker } from './DueDatePicker'
import { CategoryTag } from './CategoryTag'
import { useColorModeValue } from './ui/color-mode'
import type { Todo, Priority } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, text: string) => void
  onUpdatePriority?: (id: string, priority: Priority) => void
  onUpdateDueDate?: (id: string, dueDate: number | null) => void
  onUpdateCategories?: (id: string, categories: string[]) => void
}

export function TodoItem({ 
  todo, 
  onToggle, 
  onDelete, 
  onUpdate,
  onUpdatePriority: _onUpdatePriority,
  onUpdateDueDate,
  onUpdateCategories,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  // Theme colors
  const bgSecondary = useColorModeValue('#E5E5E5', '#2d2d2d')
  const bgTertiary = useColorModeValue('#FFFFFF', '#3d3d3d')
  const textSecondary = useColorModeValue('#000000', '#E5E5E5')
  const textTertiary = useColorModeValue('#666666', '#999999')
  const borderPrimary = useColorModeValue('#000000', '#4d4d4d')
  const borderHover = useColorModeValue('#CCCCCC', '#3d3d3d')
  const dragBorder = useColorModeValue('#666666', '#5d5d5d')

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition: dndTransition,
    isDragging,
  } = useSortable({ id: todo.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: dndTransition,
    opacity: isDragging ? 0.5 : todo.completed ? 0.6 : 1,
  }

  const handleEdit = () => {
    setIsEditing(true)
    setEditText(todo.text)
  }

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText.trim())
    } else {
      setEditText(todo.text)
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, y: -10 }}
      animate={{ 
        opacity: isDragging ? 0.7 : todo.completed ? 0.6 : 1,
        y: 0,
        scale: isDragging ? 1.02 : 1,
      }}
      exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
      whileHover={!isDragging ? { 
        scale: 1.01, 
        y: -2,
        transition: { duration: 0.2 }
      } : {}}
      transition={{ 
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      }}
      layout
    >
      <Box
        p={5}
        borderRadius="xl"
        bg={bgSecondary}
        border="2px solid"
        borderColor={isDragging ? dragBorder : borderPrimary}
        boxShadow={
          isDragging
            ? '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.4)'
            : '0 1px 3px 0 rgba(0, 0, 0, 0.3), 0 1px 2px 0 rgba(0, 0, 0, 0.2)'
        }
        transition="all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
        cursor={isDragging ? 'grabbing' : 'grab'}
        role="article"
        aria-label={`Todo: ${todo.text}${todo.completed ? ', completed' : ''}${todo.priority && todo.priority !== 'none' ? `, ${todo.priority} priority` : ''}${todo.dueDate ? `, due ${new Date(todo.dueDate).toLocaleDateString()}` : ''}`}
      >
      <VStack gap={3} align="stretch">
      <HStack gap={4} justify="space-between" align="center">
        <HStack 
          gap={3} 
          flex="1" 
          align="center" 
          cursor="pointer"
        >
          <Box
            {...attributes}
            {...listeners}
            display="flex"
            alignItems="center"
            cursor="grab"
            _active={{ cursor: 'grabbing' }}
            p={1}
            borderRadius="md"
            _hover={{ bg: borderHover }}
            transition="background 0.2s"
          >
            <MdDragIndicator size={20} color={textTertiary} />
          </Box>
          <Box
            onClick={(e) => {
              e.stopPropagation()
              onToggle(todo.id)
            }}
            display="flex"
            alignItems="center"
          >
            <Checkbox.Root
              checked={todo.completed}
              onCheckedChange={() => {
                onToggle(todo.id)
              }}
              size="lg"
              colorPalette="gray"
              aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
            >
              <Checkbox.Control />
            </Checkbox.Root>
          </Box>
          {isEditing ? (
            <HStack gap={2} flex="1">
              <Input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={handleSave}
                autoFocus
                bg={bgTertiary}
                border="2px solid"
                borderColor={borderPrimary}
                borderRadius="md"
                px={2}
                py={1}
                fontSize="md"
                color={textSecondary}
                _focus={{
                  borderColor: borderPrimary,
                  boxShadow: '0 0 0 2px rgba(0, 0, 0, 0.2)',
                }}
              />
              <IconButton
                aria-label="Save"
                size="xs"
                bg={borderPrimary}
                color={bgSecondary}
                onClick={handleSave}
                borderRadius="md"
                _hover={{
                  bg: bgSecondary,
                  color: textSecondary,
                }}
              >
                <MdCheck size={16} />
              </IconButton>
              <IconButton
                aria-label="Cancel"
                size="xs"
                bg={bgSecondary}
                color={textSecondary}
                border="1px solid"
                borderColor={borderPrimary}
                onClick={handleCancel}
                borderRadius="md"
                _hover={{
                  bg: borderPrimary,
                  color: bgSecondary,
                }}
              >
                <MdClose size={16} />
              </IconButton>
            </HStack>
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                style={{ flex: 1 }}
              >
                <Text
                  as={todo.completed ? 's' : 'span'}
                  color={todo.completed ? textTertiary : textSecondary}
                  fontSize="md"
                  fontWeight={todo.completed ? '400' : '500'}
                  flex="1"
                  userSelect="none"
                  onClick={() => onToggle(todo.id)}
                  onDoubleClick={handleEdit}
                  style={{
                    transition: 'all 0.3s ease',
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onToggle(todo.id)
                    } else if (e.key === 'e' || e.key === 'E') {
                      e.preventDefault()
                      handleEdit()
                    }
                  }}
                  aria-label={`${todo.text}. ${todo.completed ? 'Completed' : 'Not completed'}. Double click or press E to edit.`}
                >
                  {todo.text}
                </Text>
              </motion.div>
              <IconButton
                aria-label="Edit todo"
                size="sm"
                bg={bgSecondary}
                color={textSecondary}
                border="1px solid"
                borderColor={borderPrimary}
                variant="outline"
                onClick={handleEdit}
                borderRadius="md"
                _hover={{
                  bg: borderPrimary,
                  color: bgSecondary,
                  borderColor: bgSecondary,
                }}
                transition="all 0.2s"
              >
                <MdEdit size={16} />
              </IconButton>
            </>
          )}
        </HStack>
        {!isEditing && (
          <IconButton
            aria-label="Delete todo"
            size="sm"
            bg={bgSecondary}
            color={textSecondary}
            border="1px solid"
            borderColor={borderPrimary}
            variant="outline"
            onClick={() => onDelete(todo.id)}
            borderRadius="md"
            _hover={{
              bg: borderPrimary,
              color: bgSecondary,
              borderColor: bgSecondary,
              transform: 'scale(1.1)',
            }}
            transition="all 0.2s"
          >
            <MdDelete size={18} />
          </IconButton>
        )}
      </HStack>
      
      {/* Priority, Due Date, and Categories */}
      {(todo.priority && todo.priority !== 'none') || todo.dueDate || (todo.categories && todo.categories.length > 0) ? (
        <HStack gap={3} align="center" flexWrap="wrap" pt={2} borderTop="1px solid" borderColor={borderHover}>
          {todo.priority && todo.priority !== 'none' && (
            <Box onClick={(e) => e.stopPropagation()}>
              <PriorityIndicator priority={todo.priority} size="sm" showLabel />
            </Box>
          )}
          {todo.dueDate && onUpdateDueDate && (
            <Box onClick={(e) => e.stopPropagation()}>
              <DueDatePicker
                value={todo.dueDate}
                onChange={(date) => onUpdateDueDate(todo.id, date)}
                isOverdue={!todo.completed && todo.dueDate < Date.now()}
              />
            </Box>
          )}
          {todo.categories && todo.categories.length > 0 && (
            <HStack gap={1} flexWrap="wrap" onClick={(e) => e.stopPropagation()}>
              {todo.categories.map((category) => (
                <CategoryTag
                  key={category}
                  category={category}
                  size="sm"
                  onRemove={onUpdateCategories ? () => {
                    const updated = todo.categories.filter((c) => c !== category)
                    onUpdateCategories(todo.id, updated)
                  } : undefined}
                />
              ))}
            </HStack>
          )}
        </HStack>
      ) : null}
      </VStack>
      </Box>
    </motion.div>
  )
}
