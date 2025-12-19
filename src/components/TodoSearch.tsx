import { Input, Box } from '@chakra-ui/react'
import { MdSearch } from 'react-icons/md'

interface TodoSearchProps {
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function TodoSearch({ searchQuery, onSearchChange }: TodoSearchProps) {
  return (
    <Box position="relative">
      <Input
        placeholder="Search todos..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        size="md"
        bg="#E5E5E5"
        border="2px solid"
        borderColor="#000000"
        borderRadius="xl"
        px={4}
        py={3}
        pl={10}
        fontSize="sm"
        color="#000000"
        _focus={{
          borderColor: '#000000',
          boxShadow: '0 0 0 3px rgba(0, 0, 0, 0.1)',
          bg: '#E5E5E5',
        }}
        _placeholder={{
          color: '#999999',
        }}
      />
      <Box
        position="absolute"
        left={3}
        top="50%"
        transform="translateY(-50%)"
        color="#666666"
        pointerEvents="none"
      >
        <MdSearch size={18} />
      </Box>
    </Box>
  )
}

