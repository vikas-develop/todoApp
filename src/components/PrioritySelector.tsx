import { HStack, Button } from '@chakra-ui/react'
import { PriorityIndicator } from './PriorityIndicator'
import type { Priority } from '../types'

interface PrioritySelectorProps {
  value: Priority
  onChange: (priority: Priority) => void
  size?: 'sm' | 'md'
}

const priorities: Priority[] = ['none', 'low', 'medium', 'high']

export function PrioritySelector({ value, onChange, size = 'md' }: PrioritySelectorProps) {
  return (
    <HStack gap={1} role="group" aria-label="Priority selector">
      {priorities.map((priority) => (
        <Button
          key={priority}
          size={size}
          onClick={() => onChange(priority)}
          bg={value === priority ? '#000000' : '#E5E5E5'}
          color={value === priority ? '#E5E5E5' : '#000000'}
          border="2px solid"
          borderColor="#000000"
          borderRadius="md"
          p={size === 'sm' ? 1 : 2}
          minW="auto"
          _hover={{
            bg: value === priority ? '#000000' : '#CCCCCC',
          }}
          transition="all 0.2s"
          aria-label={`Set priority to ${priority}`}
          aria-pressed={value === priority}
        >
          <PriorityIndicator priority={priority} size={size === 'sm' ? 'sm' : 'md'} />
        </Button>
      ))}
    </HStack>
  )
}

