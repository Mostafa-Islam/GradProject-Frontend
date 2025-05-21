import React from 'react';
import { Box, useTheme } from '@mui/material';
import ResponsiveAppBar from './assets/components/ResponsiveAppBar';
import PostCard from './assets/components/Post';
import People from './assets/components/People';
import Sidebar from './assets/components/SideBar';
import { usePostContext } from './assets/context/PostContext';

function Feed() {
  const { posts } = usePostContext();
  const theme = useTheme();

  return (
    <>
      <title>Feed</title>
      <ResponsiveAppBar />

      <Box
        display="flex"
        justifyContent="center"
        p={1}
        sx={{ 
          bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined,
          minHeight: '100vh'
        }}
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
              width: 150,
              display: { xs: 'none', md: 'block' },
              position: 'sticky',
              top: 64,
              height: 'calc(100vh - 64px)',
              overflowY: 'auto',
              bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined
            }}
          >
            <Sidebar page="feed"/>
          </Box>

          {/* Posts Section */}
          <Box 
            flex={1} 
            overflow="auto"
            sx={{
              bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined
            }}
          >
            {posts.map((post, i) => (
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
            sx={{
              bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined
            }}
          >
            <People type="suggestions" />
            <People type="friends" />
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Feed;
