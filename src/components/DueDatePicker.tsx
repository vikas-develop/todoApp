import { useState } from 'react'
import { Input, Box, Text, HStack, IconButton } from '@chakra-ui/react'
import { MdCalendarToday, MdClose } from 'react-icons/md'

interface DueDatePickerProps {
  value: number | null
  onChange: (date: number | null) => void
  isOverdue?: boolean
}

export function DueDatePicker({ value, onChange, isOverdue = false }: DueDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dateStr = value ? new Date(value).toISOString().split('T')[0] : ''

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value
    if (dateValue) {
      const timestamp = new Date(dateValue).getTime()
      onChange(timestamp)
    } else {
      onChange(null)
    }
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow'
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined })
    }
  }

  return (
    <Box position="relative">
      <HStack gap={2} align="center">
        <Box position="relative" display="inline-block">
          <Input
            type="date"
            value={dateStr}
            onChange={handleDateChange}
            position="absolute"
            opacity={0}
            width="100%"
            height="100%"
            cursor="pointer"
            zIndex={2}
            aria-label="Select due date"
          />
          <Box
            as="button"
            display="flex"
            alignItems="center"
            gap={2}
            px={3}
            py={1.5}
            borderRadius="md"
            bg={isOverdue ? '#FEE2E2' : value ? '#D1FAE5' : '#E5E5E5'}
            border="2px solid"
            borderColor={isOverdue ? '#DC2626' : value ? '#10B981' : '#000000'}
            color={isOverdue ? '#DC2626' : value ? '#10B981' : '#000000'}
            fontWeight="500"
            fontSize="sm"
            cursor="pointer"
            _hover={{
              bg: isOverdue ? '#FECACA' : value ? '#A7F3D0' : '#CCCCCC',
            }}
            transition="all 0.2s"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={value ? `Due date: ${formatDate(value)}` : 'Set due date'}
          >
            <MdCalendarToday size={16} />
            {value ? (
              <Text>{formatDate(value)}</Text>
            ) : (
              <Text>Set due date</Text>
            )}
          </Box>
        </Box>
        {value && (
          <IconButton
            aria-label="Clear due date"
            size="xs"
            bg="transparent"
            color={isOverdue ? '#DC2626' : '#666666'}
            onClick={(e) => {
              e.stopPropagation()
              onChange(null)
            }}
            _hover={{
              bg: '#CCCCCC',
            }}
          >
            <MdClose size={14} />
          </IconButton>
        )}
      </HStack>
    </Box>
  )
}

