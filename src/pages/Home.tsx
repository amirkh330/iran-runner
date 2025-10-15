import React from 'react'
import { Grid, GridItem, Box } from '@chakra-ui/react'
import MapView from '../components/MapView/MapView'
import RunControls from '../components/RunControls/RunControls'
import List from '../components/list/list'

const Home: React.FC = () => {
  return (
    <Grid templateColumns={["1fr","1fr 320px"]} gap={4}>
      <GridItem>
        <MapView />
      </GridItem>
      <GridItem>
        <Box>
          <RunControls />
          <Box mt={4}>
            <List />
          </Box>
        </Box>
      </GridItem>
    </Grid>
  )
}

export default Home
