import { useState } from 'react'
import { HStack, Button, Box, VStack, Text } from '@chakra-ui/react'
import { MdSort, MdArrowDropDown } from 'react-icons/md'
import type { SortType } from '../types'

interface TodoSortProps {
  currentSort: SortType
  onSortChange: (sort: SortType) => void
}

export function TodoSort({ currentSort, onSortChange }: TodoSortProps) {
  const [isOpen, setIsOpen] = useState(false)

  const sortOptions: { label: string; value: SortType }[] = [
    { label: 'Custom Order', value: 'custom' },
    { label: 'Date (Newest)', value: 'date-newest' },
    { label: 'Date (Oldest)', value: 'date-oldest' },
    { label: 'Alphabetical', value: 'alphabetical' },
    { label: 'Completion Status', value: 'completion' },
    { label: 'Priority', value: 'priority' },
    { label: 'Due Date', value: 'due-date' },
  ]

  const currentSortLabel = sortOptions.find((opt) => opt.value === currentSort)?.label || 'Custom Order'

  return (
    <Box position="relative">
      <HStack gap={2} justify="center" flexWrap="wrap">
        <Text fontSize="sm" fontWeight="600" color="#666666" display="flex" alignItems="center" gap={1}>
          <MdSort /> Sort:
        </Text>
        <Button
          size="sm"
          bg="#E5E5E5"
          color="#000000"
          border="2px solid"
          borderColor="#000000"
          borderRadius="full"
          fontWeight="600"
          px={4}
          py={2}
          onClick={() => setIsOpen(!isOpen)}
          _hover={{
            bg: '#000000',
            color: '#E5E5E5',
            borderColor: '#000000',
          }}
          transition="all 0.2s"
          display="flex"
          alignItems="center"
          gap={2}
        >
          {currentSortLabel}
          <MdArrowDropDown />
        </Button>
      </HStack>
      {isOpen && (
        <Box
          position="absolute"
          top="100%"
          left="50%"
          transform="translateX(-50%)"
          mt={2}
          bg="#E5E5E5"
          border="2px solid"
          borderColor="#000000"
          borderRadius="lg"
          boxShadow="0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)"
          zIndex={1000}
          minW="200px"
        >
          <VStack gap={0} align="stretch" p={1}>
            {sortOptions.map((option) => (
              <Button
                key={option.value}
                onClick={() => {
                  onSortChange(option.value)
                  setIsOpen(false)
                }}
                bg={currentSort === option.value ? '#000000' : 'transparent'}
                color={currentSort === option.value ? '#E5E5E5' : '#000000'}
                borderRadius="md"
                justifyContent="flex-start"
                fontWeight="500"
                _hover={{
                  bg: currentSort === option.value ? '#000000' : '#CCCCCC',
                }}
                transition="all 0.2s"
              >
                {option.label}
              </Button>
            ))}
          </VStack>
        </Box>
      )}
      {isOpen && (
        <Box
          position="fixed"
          top={0}
          left={0}
          right={0}
          bottom={0}
          zIndex={999}
          onClick={() => setIsOpen(false)}
        />
      )}
    </Box>
  )
}

