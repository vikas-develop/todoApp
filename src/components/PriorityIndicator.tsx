import { HStack, Box, Text } from '@chakra-ui/react'
import { MdFlag } from 'react-icons/md'
import type { Priority } from '../types'

interface PriorityIndicatorProps {
  priority: Priority
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

const priorityConfig: Record<Priority, { color: string; label: string; bg: string }> = {
  high: { color: '#DC2626', label: 'High', bg: '#FEE2E2' },
  medium: { color: '#F59E0B', label: 'Medium', bg: '#FEF3C7' },
  low: { color: '#10B981', label: 'Low', bg: '#D1FAE5' },
  none: { color: '#6B7280', label: 'None', bg: '#F3F4F6' },
}

export function PriorityIndicator({ priority, size = 'md', showLabel = false }: PriorityIndicatorProps) {
  const config = priorityConfig[priority || 'none']
  const iconSize = size === 'sm' ? 14 : size === 'lg' ? 20 : 16

  return (
    <HStack gap={1} display="inline-flex" alignItems="center">
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={size === 'sm' ? 0.5 : 1}
        borderRadius="md"
        bg={config.bg}
        aria-label={`Priority: ${config.label}`}
      >
        <MdFlag size={iconSize} color={config.color} />
      </Box>
      {showLabel && (
        <Text fontSize={size === 'sm' ? 'xs' : 'sm'} color={config.color} fontWeight="600">
          {config.label}
        </Text>
      )}
    </HStack>
  )
}

