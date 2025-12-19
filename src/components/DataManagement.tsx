import { useState } from 'react'
import { HStack, Button, Box, VStack, Text, Input } from '@chakra-ui/react'
import { MdFileDownload, MdFileUpload } from 'react-icons/md'
import { toast } from 'sonner'

interface DataManagementProps {
  onExport: (format: 'json' | 'csv') => string
  onImport: (data: string, format: 'json' | 'csv') => void
}

export function DataManagement({ onExport, onImport }: DataManagementProps) {
  const [importFile, setImportFile] = useState<File | null>(null)

  const handleExport = (format: 'json' | 'csv') => {
    try {
      const data = onExport(format)
      const blob = new Blob([data], { type: format === 'json' ? 'application/json' : 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `todos.${format}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      toast.success(`Todos exported as ${format.toUpperCase()}`)
    } catch (error) {
      toast.error('Failed to export todos')
    }
  }

  const handleImport = () => {
    if (!importFile) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const format = importFile.name.endsWith('.csv') ? 'csv' : 'json'
        onImport(content, format)
        toast.success(`Todos imported from ${format.toUpperCase()}`)
        setImportFile(null)
      } catch (error) {
        toast.error('Failed to import todos')
      }
    }
    reader.readAsText(importFile)
  }

  return (
    <Box
      p={5}
      borderRadius="xl"
      bg="#E5E5E5"
      border="2px solid"
      borderColor="#000000"
    >
      <VStack gap={4} align="stretch">
        <Text fontSize="lg" fontWeight="600" color="#000000">
          Data Management
        </Text>

        {/* Export */}
        <Box>
          <Text fontSize="sm" fontWeight="600" color="#666666" mb={2}>
            Export Todos
          </Text>
          <HStack gap={2}>
            <Button
              size="sm"
              bg="#000000"
              color="#E5E5E5"
              border="2px solid"
              borderColor="#000000"
              borderRadius="md"
              onClick={() => handleExport('json')}
              _hover={{
                bg: '#E5E5E5',
                color: '#000000',
              }}
              aria-label="Export as JSON"
            >
              <HStack gap={1}>
                <MdFileDownload size={16} />
                <Text>Export JSON</Text>
              </HStack>
            </Button>
            <Button
              size="sm"
              bg="#000000"
              color="#E5E5E5"
              border="2px solid"
              borderColor="#000000"
              borderRadius="md"
              onClick={() => handleExport('csv')}
              _hover={{
                bg: '#E5E5E5',
                color: '#000000',
              }}
              aria-label="Export as CSV"
            >
              <HStack gap={1}>
                <MdFileDownload size={16} />
                <Text>Export CSV</Text>
              </HStack>
            </Button>
          </HStack>
        </Box>

        {/* Import */}
        <Box>
          <Text fontSize="sm" fontWeight="600" color="#666666" mb={2}>
            Import Todos
          </Text>
          <VStack gap={2} align="stretch">
            <Input
              type="file"
              accept=".json,.csv"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) {
                  setImportFile(file)
                }
              }}
              size="sm"
              bg="#FFFFFF"
              border="2px solid"
              borderColor="#000000"
              borderRadius="md"
              aria-label="Select file to import"
            />
            {importFile && (
              <HStack justify="space-between">
                <Text fontSize="sm" color="#666666">
                  {importFile.name}
                </Text>
                <Button
                  size="sm"
                  bg="#000000"
                  color="#E5E5E5"
                  border="2px solid"
                  borderColor="#000000"
                  borderRadius="md"
                  onClick={handleImport}
                  _hover={{
                    bg: '#E5E5E5',
                    color: '#000000',
                  }}
                  aria-label="Import todos"
                >
                  <HStack gap={1}>
                    <MdFileUpload size={16} />
                    <Text>Import</Text>
                  </HStack>
                </Button>
              </HStack>
            )}
          </VStack>
        </Box>
      </VStack>
    </Box>
  )
}

