import { Box, VStack, HStack, Text, Progress, Grid } from '@chakra-ui/react'
import { MdTrendingUp, MdCalendarToday, MdFlag, MdCheckCircle } from 'react-icons/md'
import { motion } from 'framer-motion'
import type { Category } from '../types'

interface AnalyticsData {
  completionPercentage: number
  overdueCount: number
  highPriorityCount: number
  todayCount: number
  thisWeekCount: number
  categoryStats: Record<Category, number>
}

interface TodoAnalyticsProps {
  analytics: AnalyticsData
}

export function TodoAnalytics({ analytics }: TodoAnalyticsProps) {
  const StatCard = ({ 
    icon, 
    label, 
    value, 
    color 
  }: { 
    icon: React.ReactNode
    label: string
    value: number | string
    color: string
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box
        p={4}
        borderRadius="xl"
        bg="#E5E5E5"
        border="2px solid"
        borderColor="#000000"
        boxShadow="0 2px 4px rgba(0, 0, 0, 0.1)"
      >
        <HStack gap={3} align="center">
          <Box
            p={2}
            borderRadius="md"
            bg={color}
            color="#FFFFFF"
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            {icon}
          </Box>
          <VStack align="start" gap={0}>
            <Text fontSize="xs" color="#666666" fontWeight="500">
              {label}
            </Text>
            <Text fontSize="2xl" fontWeight="700" color="#000000">
              {value}
            </Text>
          </VStack>
        </HStack>
      </Box>
    </motion.div>
  )

  const categoryEntries = Object.entries(analytics.categoryStats).sort((a, b) => b[1] - a[1])

  return (
    <VStack gap={4} align="stretch">
      {/* Completion Progress */}
      <Box
        p={5}
        borderRadius="xl"
        bg="#E5E5E5"
        border="2px solid"
        borderColor="#000000"
      >
        <HStack justify="space-between" mb={3}>
          <Text fontSize="lg" fontWeight="600" color="#000000" display="flex" alignItems="center" gap={2}>
            <MdTrendingUp size={20} />
            Completion Progress
          </Text>
          <Text fontSize="2xl" fontWeight="700" color="#000000">
            {analytics.completionPercentage}%
          </Text>
        </HStack>
        <Progress.Root
          value={analytics.completionPercentage}
          size="lg"
          colorPalette="gray"
          borderRadius="full"
          bg="#CCCCCC"
        >
          <Progress.Track>
            <Progress.Range bg="#000000" />
          </Progress.Track>
        </Progress.Root>
      </Box>

      {/* Stats Grid */}
      <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={3}>
        <StatCard
          icon={<MdFlag size={20} />}
          label="High Priority"
          value={analytics.highPriorityCount}
          color="#DC2626"
        />
        <StatCard
          icon={<MdCalendarToday size={20} />}
          label="Overdue"
          value={analytics.overdueCount}
          color="#DC2626"
        />
        <StatCard
          icon={<MdCalendarToday size={20} />}
          label="Due Today"
          value={analytics.todayCount}
          color="#F59E0B"
        />
        <StatCard
          icon={<MdCheckCircle size={20} />}
          label="This Week"
          value={analytics.thisWeekCount}
          color="#10B981"
        />
      </Grid>

      {/* Category Stats */}
      {categoryEntries.length > 0 && (
        <Box
          p={5}
          borderRadius="xl"
          bg="#E5E5E5"
          border="2px solid"
          borderColor="#000000"
        >
          <Text fontSize="lg" fontWeight="600" color="#000000" mb={3}>
            Categories
          </Text>
          <VStack gap={2} align="stretch">
            {categoryEntries.map(([category, count]) => (
              <HStack key={category} justify="space-between">
                <Text fontSize="sm" color="#666666" fontWeight="500">
                  {category}
                </Text>
                <Text fontSize="sm" color="#000000" fontWeight="600">
                  {count} {count === 1 ? 'todo' : 'todos'}
                </Text>
              </HStack>
            ))}
          </VStack>
        </Box>
      )}
    </VStack>
  )
}

