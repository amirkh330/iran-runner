import React from 'react'
import { Button, VStack, Text } from '@chakra-ui/react'
import useRun from '../../hooks/useRun.biz'

const RunControls: React.FC = () => {
  const { isRunning, start, stop, stats } = useRun({})

  return (
    <VStack align="stretch">
      <Text>Distance: {stats.distance?.toFixed(2) ?? '0.00'} km</Text>
      <Text>Pace: {stats.pace ?? '--'}</Text>
      <Text>Time: {stats.time ?? '00:00:00'}</Text>
      <Button colorScheme={isRunning ? 'red' : 'green'} onClick={() => (isRunning ? stop() : start())}>
        {isRunning ? 'Stop' : 'Start'}
      </Button>
    </VStack>
  )
}

export default RunControls
