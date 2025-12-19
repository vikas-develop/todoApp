import { useState } from 'react'
import { HStack, Input, Button, Box, VStack } from '@chakra-ui/react'
import { MdAdd } from 'react-icons/md'
import { CategoryTag } from './CategoryTag'
import type { Category } from '../types'

interface CategorySelectorProps {
  value: Category[]
  onChange: (categories: Category[]) => void
  availableCategories?: Category[]
}

export function CategorySelector({ value, onChange, availableCategories = [] }: CategorySelectorProps) {
  const [inputValue, setInputValue] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const handleAddCategory = () => {
    const trimmed = inputValue.trim()
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed])
      setInputValue('')
    }
  }

  const handleRemoveCategory = (category: Category) => {
    onChange(value.filter((c) => c !== category))
  }

  const handleSelectCategory = (category: Category) => {
    if (!value.includes(category)) {
      onChange([...value, category])
    }
  }

  const unselectedCategories = availableCategories.filter((c) => !value.includes(c))

  return (
    <VStack gap={2} align="stretch">
      <HStack gap={2} flexWrap="wrap">
        {value.map((category) => (
          <CategoryTag
            key={category}
            category={category}
            onRemove={() => handleRemoveCategory(category)}
          />
        ))}
      </HStack>
      <HStack gap={2}>
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              handleAddCategory()
            }
          }}
          placeholder="Add category"
          size="sm"
          bg="#FFFFFF"
          border="2px solid"
          borderColor="#000000"
          borderRadius="md"
          aria-label="Category input"
        />
        <Button
          size="sm"
          onClick={handleAddCategory}
          bg="#000000"
          color="#E5E5E5"
          border="2px solid"
          borderColor="#000000"
          borderRadius="md"
          _hover={{
            bg: '#E5E5E5',
            color: '#000000',
          }}
          aria-label="Add category"
        >
          <MdAdd size={16} />
        </Button>
      </HStack>
      {unselectedCategories.length > 0 && (
        <Box>
          <Button
            size="xs"
            variant="ghost"
            onClick={() => setIsOpen(!isOpen)}
            fontSize="xs"
            color="#666666"
            _hover={{ color: '#000000' }}
          >
            {isOpen ? 'Hide' : 'Show'} existing categories
          </Button>
          {isOpen && (
            <HStack gap={1} mt={2} flexWrap="wrap">
              {unselectedCategories.map((category) => (
                <Box
                  key={category}
                  as="button"
                  onClick={() => handleSelectCategory(category)}
                  aria-label={`Add category ${category}`}
                >
                  <CategoryTag category={category} size="sm" />
                </Box>
              ))}
            </HStack>
          )}
        </Box>
      )}
    </VStack>
  )
}

