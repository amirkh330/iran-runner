import React from 'react'
import { Box, Flex, Heading } from '@chakra-ui/react'
import Home from './pages/Home'

const App: React.FC = () => {
  return (
    <Flex minH="100vh" direction="column">
      <Box as="header" p={4} boxShadow="sm">
        <Heading size="md">Run PWA</Heading>
      </Box>
      <Box flex={1} p={4}>
        <Home />
      </Box>
    </Flex>
  )
}

export default App
