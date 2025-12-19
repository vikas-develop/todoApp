import { IconButton } from '@chakra-ui/react'
import { MdDarkMode, MdLightMode } from 'react-icons/md'
import { useColorMode } from './ui/color-mode'

export function ThemeToggle() {
  const { colorMode, toggleColorMode } = useColorMode()

  return (
    <IconButton
      aria-label={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={toggleColorMode}
      size="md"
      bg="#E5E5E5"
      color="#000000"
      border="2px solid"
      borderColor="#000000"
      borderRadius="full"
      _hover={{
        bg: '#000000',
        color: '#E5E5E5',
      }}
      transition="all 0.2s"
    >
      {colorMode === 'light' ? <MdDarkMode size={20} /> : <MdLightMode size={20} />}
    </IconButton>
  )
}

