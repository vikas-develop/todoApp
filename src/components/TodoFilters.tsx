import { HStack, Button } from '@chakra-ui/react'
import type { FilterType } from '../store/todoStore'

interface TodoFiltersProps {
  currentFilter: FilterType
  onFilterChange: (filter: FilterType) => void
}

export function TodoFilters({ currentFilter, onFilterChange }: TodoFiltersProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ]

  return (
    <HStack gap={2} justify="center" flexWrap="wrap">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          size="sm"
          bg={currentFilter === filter.value ? '#000000' : '#E5E5E5'}
          color={currentFilter === filter.value ? '#E5E5E5' : '#000000'}
          border="2px solid"
          borderColor="#000000"
          onClick={() => onFilterChange(filter.value)}
          borderRadius="full"
          fontWeight="600"
          px={4}
          py={2}
          _hover={{
            bg: currentFilter === filter.value ? '#E5E5E5' : '#000000',
            color: currentFilter === filter.value ? '#000000' : '#E5E5E5',
            borderColor: '#000000',
          }}
          transition="all 0.2s"
        >
          {filter.label}
        </Button>
      ))}
    </HStack>
  )
}

