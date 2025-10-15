import React from 'react'
import { VStack, Box, Text } from '@chakra-ui/react'
import useList from './list.biz'
import { IListProps } from './list.type'

const List: React.FC<IListProps> = (props) => {
  const { items } = useList(props)
  return (
    <VStack align="stretch" spacing={3}>
      {items.length === 0 ? (
        <Box p={4} borderWidth={1} borderRadius="md">No items</Box>
      ) : (
        items.map((it) => (
          <Box key={it.id} p={3} borderWidth={1} borderRadius="md">
            <Text fontWeight="bold">{it.title}</Text>
            {it.subtitle && <Text fontSize="sm">{it.subtitle}</Text>}
          </Box>
        ))
      )}
    </VStack>
  )
}

export default List
