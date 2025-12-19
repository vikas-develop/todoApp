import { Box, Spinner, Text, VStack } from '@chakra-ui/react'
import { motion } from 'framer-motion'

export function LoadingState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        minH="200px"
        p={8}
        borderRadius="2xl"
        bg="#E5E5E5"
        border="2px dashed"
        borderColor="#000000"
      >
        <VStack gap={4}>
          <Spinner
            size="xl"
            color="#000000"
          />
          <Text color="#666666" fontSize="sm" fontWeight="500">
            Loading todos...
          </Text>
        </VStack>
      </Box>
    </motion.div>
  )
}

