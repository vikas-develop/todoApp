import { IconButton } from '@chakra-ui/react'
import { MdDarkMode, MdLightMode } from 'react-icons/md'
import { useColorMode, useColorModeValue } from './ui/color-mode'

export function ThemeToggle() {
  const { colorMode, toggleColorMode } = useColorMode()
  const bg = useColorModeValue('#E5E5E5', '#2d2d2d')
  const color = useColorModeValue('#000000', '#E5E5E5')
  const borderColor = useColorModeValue('#000000', '#4d4d4d')
  const hoverBg = useColorModeValue('#000000', '#3d3d3d')
  const hoverColor = useColorModeValue('#E5E5E5', '#FFFFFF')

  return (
    <IconButton
      aria-label={colorMode === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={toggleColorMode}
      size="md"
      bg={bg}
      color={color}
      border="2px solid"
      borderColor={borderColor}
      borderRadius="full"
      _hover={{
        bg: hoverBg,
        color: hoverColor,
      }}
      transition="all 0.2s"
    >
      {colorMode === 'light' ? <MdDarkMode size={20} /> : <MdLightMode size={20} />}
    </IconButton>
  )
}

