import React from 'react';
import './App.css'
import ResponsiveAppBar from './assets/components/ResponsiveAppBar'
import PostCard from './assets/components/post';
import {initialPosts} from './assets/context/PostContext';
import { Box } from '@mui/material';
import People from './assets/components/People';
import Sidebar from './assets/components/SideBar';
import CurrencyConverter from './assets/components/Currency';


function Feed() {

  
  return (
    <>
    <title>Feed</title>
      <ResponsiveAppBar />
  
      <Box
        display="flex"
        justifyContent="center"
        p={1}
      >
        {/* Unified layout container */}
        <Box
          display="flex"
          width="100%"
          maxWidth="1200px"
          gap={4} // equal spacing between parts
        >
          {/* Left Sidebar */}
          <Box
            sx={{
              width: 250,
              display: { xs: 'none', md: 'block' },
              position: 'sticky',
              top: 64,
              height: 'calc(100vh - 64px)',
              overflowY: 'auto',
            }}
          >
            <Sidebar page = "feed"/>
          </Box>
  
          {/* Posts Section */}
          <Box flex={1} overflow="auto">
            {initialPosts.map((post, i) => (
              <PostCard key={i} post={post} />
            ))}
          </Box>
  
          {/* Right Sidebar */}
          <Box
            width={200}
            display={{ xs: 'none', md: 'flex' }}
            flexDirection="column"
            gap={2}
            position="sticky"
            top={80}
            height="fit-content"
          >
            <People type="suggestions" />
            <People type="friends" />
          </Box>
        </Box>
      </Box>
      <CurrencyConverter />
    </>
  );  
  
}

export default Feed
