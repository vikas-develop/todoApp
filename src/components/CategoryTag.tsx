import { Box, Text, IconButton } from '@chakra-ui/react'
import { MdClose } from 'react-icons/md'
import { motion } from 'framer-motion'

interface CategoryTagProps {
  category: string
  onRemove?: () => void
  color?: string
  size?: 'sm' | 'md'
}

// Generate a consistent color for a category name
const getCategoryColor = (category: string): { bg: string; color: string; border: string } => {
  const colors = [
    { bg: '#DBEAFE', color: '#1E40AF', border: '#3B82F6' }, // Blue
    { bg: '#FCE7F3', color: '#9F1239', border: '#EC4899' }, // Pink
    { bg: '#F3E8FF', color: '#6B21A8', border: '#A855F7' }, // Purple
    { bg: '#FEF3C7', color: '#92400E', border: '#F59E0B' }, // Yellow
    { bg: '#D1FAE5', color: '#065F46', border: '#10B981' }, // Green
    { bg: '#FEE2E2', color: '#991B1B', border: '#EF4444' }, // Red
  ]
  
  // Use hash of category name to pick a consistent color
  let hash = 0
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash)
  }
  const index = Math.abs(hash) % colors.length
  return colors[index]
}

export function CategoryTag({ category, onRemove, color, size = 'md' }: CategoryTagProps) {
  const categoryColor = color ? { bg: color, color: '#000000', border: '#000000' } : getCategoryColor(category)
  const fontSize = size === 'sm' ? 'xs' : 'sm'
  const padding = size === 'sm' ? '2px 6px' : '4px 8px'

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <Box
        display="inline-flex"
        alignItems="center"
        px={padding.split(' ')[1]}
        py={padding.split(' ')[0]}
        borderRadius="full"
        bg={categoryColor.bg}
        border="1px solid"
        borderColor={categoryColor.border}
        fontSize={fontSize}
        fontWeight="500"
        color={categoryColor.color}
        role="button"
        aria-label={`Category: ${category}`}
      >
        <Text as="span" mr={onRemove ? 1 : 0}>
          {category}
        </Text>
        {onRemove && (
          <IconButton
            aria-label={`Remove category ${category}`}
            size="xs"
            variant="ghost"
            minW="auto"
            h="auto"
            p={0}
            onClick={(e) => {
              e.stopPropagation()
              onRemove()
            }}
            _hover={{ bg: 'transparent', opacity: 0.7 }}
          >
            <MdClose size={12} />
          </IconButton>
        )}
      </Box>
    </motion.div>
  )
}

