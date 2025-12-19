import { useState } from 'react'
import { Input, Button, HStack, VStack, Box, Text, IconButton } from '@chakra-ui/react'
import { MdAdd, MdExpandMore, MdExpandLess } from 'react-icons/md'
import { PrioritySelector } from './PrioritySelector'
import { DueDatePicker } from './DueDatePicker'
import { CategorySelector } from './CategorySelector'
import type { Priority, Category } from '../types'

interface TodoInputProps {
  onAdd: (text: string, priority?: Priority, dueDate?: number | null, categories?: Category[]) => void
  availableCategories?: Category[]
}

export function TodoInput({ onAdd, availableCategories = [] }: TodoInputProps) {
  const [inputValue, setInputValue] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)
  const [priority, setPriority] = useState<Priority>('none')
  const [dueDate, setDueDate] = useState<number | null>(null)
  const [categories, setCategories] = useState<Category[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedValue = inputValue.trim()
    if (trimmedValue) {
      onAdd(trimmedValue, priority, dueDate, categories)
      setInputValue('')
      setPriority('none')
      setDueDate(null)
      setCategories([])
      setIsExpanded(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as any)
    }
  }

  return (
    <VStack as="form" onSubmit={handleSubmit} gap={3} align="stretch">
      <HStack gap={3}>
        <Input
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          size="lg"
          bg="#FFFFFF"
          border="2px solid"
          borderColor="#000000"
          borderRadius="xl"
          px={4}
          py={6}
          fontSize="md"
          color="#000000"
          _focus={{
            borderColor: '#000000',
            boxShadow: '0 0 0 3px rgba(0, 0, 0, 0.1)',
            bg: '#FFFFFF',
          }}
          _placeholder={{
            color: '#999999',
          }}
          aria-label="Todo input"
        />
        <Button
          type="submit"
          bg="#000000"
          color="#E5E5E5"
          size="lg"
          px={8}
          borderRadius="xl"
          fontWeight="600"
          border="2px solid"
          borderColor="#000000"
          boxShadow="0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)"
          _hover={{
            bg: '#E5E5E5',
            color: '#000000',
            transform: 'translateY(-1px)',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
          }}
          _active={{
            transform: 'translateY(0)',
          }}
          transition="all 0.2s"
          aria-label="Add todo"
        >
          <MdAdd size={20} style={{ marginRight: '6px' }} />
          Add Task
        </Button>
        <IconButton
          aria-label={isExpanded ? 'Hide options' : 'Show options'}
          aria-expanded={isExpanded}
          size="lg"
          bg="#E5E5E5"
          color="#000000"
          border="2px solid"
          borderColor="#000000"
          borderRadius="xl"
          onClick={() => setIsExpanded(!isExpanded)}
          _hover={{
            bg: '#CCCCCC',
          }}
        >
          {isExpanded ? <MdExpandLess size={20} /> : <MdExpandMore size={20} />}
        </IconButton>
      </HStack>
      
      {isExpanded && (
        <Box
          p={4}
          borderRadius="lg"
          bg="#F5F5F5"
          border="1px solid"
          borderColor="#CCCCCC"
        >
          <VStack gap={4} align="stretch">
            <Box>
              <Text fontSize="sm" fontWeight="600" mb={2} color="#666666">
                Priority
              </Text>
              <PrioritySelector value={priority} onChange={setPriority} />
            </Box>
            <Box>
              <Text fontSize="sm" fontWeight="600" mb={2} color="#666666">
                Due Date
              </Text>
              <DueDatePicker value={dueDate} onChange={setDueDate} />
            </Box>
            <Box>
              <Text fontSize="sm" fontWeight="600" mb={2} color="#666666">
                Categories
              </Text>
              <CategorySelector
                value={categories}
                onChange={setCategories}
                availableCategories={availableCategories}
              />
            </Box>
          </VStack>
        </Box>
      )}
    </VStack>
  )
}
