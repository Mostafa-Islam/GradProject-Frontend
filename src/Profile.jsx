import React, { useEffect } from 'react';
import './App.css';
import ResponsiveAppBar from './assets/components/ResponsiveAppBar';
import PostCard from './assets/components/Post';
import Sidebar from './assets/components/SideBar';
import AboutSection from './assets/components/AboutSection';
import {
  Box,
  Avatar,
  Typography,
  Tabs,
  Tab,
  Paper
} from '@mui/material';
import avatarKhalid from './assets/khalid.jpg'
import avatarHany from './assets/hany.jpg'
import avatarHazem from './assets/hazem.jpg'
import postKhalid from './assets/postKhalid.jpg'
import postJinzo from './assets/jinzo.jpg'
import { usePostContext } from './assets/context/PostContext';

const user = {
  name: 'Mohamed Hazem',
  username: 'MohamedHazem',
  bio: `a passionate traveler and adventure seeker. 🌍
I've been to over 25 countries and counting, with a love for exploring hidden gems, meeting new people, and embracing diverse cultures.`,
  location: 'Alexandria, Egypt',
  joined: 'June 2024',
  job: 'Sporting scout',
  relationship: 'Single',
  preferences: ['Beaches', 'Hiking', 'Camping', 'Skiing', 'Shopping', 'Mountains', 'History'],
  photos: [
    postKhalid,
    avatarHazem,
    avatarHany,
    avatarKhalid
  ]
};

function Profile() {
  // Get posts from context
  const { posts } = usePostContext();
  
  // Debug: Log posts from context when component mounts or posts change
  useEffect(() => {
    console.log('Posts from context:', posts);
  }, [posts]);
  
  // Filter posts for the current user
  // Be inclusive in what we consider "user's posts"
  const userPosts = posts.filter(post => {
    // Check for typical names from new posts or the current user
    const isUserPost = 
      post.user.name === 'You' || 
      post.user.name === 'Mohamed Hazem' || 
      post.user.name === user.name;
    
    // Log for debugging
    if (isUserPost) {
      console.log('Found user post:', post);
    }
    
    return isUserPost;
  });
  
  // Post count
  const postCount = userPosts.length;

  return (
    <>
      <title>Profile</title>
      <ResponsiveAppBar />

      <Box display="flex" bgcolor="#f0f2f5">
        {/* Sidebar */}
        <Box
          sx={{
            width: 300,
            display: { xs: 'none', md: 'block' },
            position: 'fixed',
            top: 64,
            bottom: 0,
            left: 100,
            overflowY: 'auto',
            borderRight: '1px solid #eee',
            backgroundColor: '#fff',
            zIndex: 10,
          }}
        >
          <Sidebar page="profile" />
        </Box>

        {/* Main Content */}
        <Box
          sx={{
            flexGrow: 1,
            ml: { md: '250px', xs: 0 },
            pt: 2,
            px: { xs: 1, sm: 2, md: 3 },
            maxWidth: { xs: '100%', md: 'calc(100% - 250px)' },
            width: '100%',
            mx: 'auto',
          }}
        >
          {/* Cover Photo */}
          <Box
            sx={{
              backgroundImage: `url(${postJinzo})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              height: 220,
              borderRadius: 3,
              position: 'relative',
              mb: 6,
            }}
          >
            <Avatar
              src={avatarHazem}
              alt="Profile"
              sx={{
                width: 120,
                height: 120,
                border: '4px solid white',
                position: 'absolute',
                bottom: -60,
                left: '16%',
                transform: 'translateX(-50%)',
                boxShadow: 3,
              }}
            />
          </Box>

          {/* Layout */}
          <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={2} flexWrap="wrap">
            {/* Left: About Section */}
            <Box flex={1} width="100%" maxWidth={{ md: 360 }}>
              <Paper elevation={1} sx={{ borderRadius: 3, overflow: 'hidden' }}>
                <AboutSection user={user} />
              </Paper>
            </Box>


            {/* Right: Feed Section */}
            <Box flex={2} minWidth={0}>
              {/* Tabs */}
              <Paper
                elevation={1}
                sx={{
                  px: { xs: 1, sm: 1.5 },
                  py: 0.75,
                  mb: 2,
                  borderRadius: 2,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: '#fff',
                  flexWrap: 'wrap',
                  rowGap: 1,
                }}
              >
                <Tabs
                  value={0}
                  textColor="primary"
                  indicatorColor="primary"
                  sx={{
                    '& .MuiTab-root': {
                      textTransform: 'none',
                      fontWeight: 600,
                      fontSize: '16px',
                      mr: 3,
                    },
                  }}
                >
                  <Tab label="Posts" />
                  <Tab label="Photos/videos" />
                  <Tab label="Friends" />
                </Tabs>
                <Typography variant="body2" color="text.secondary">
                  {postCount}
                </Typography>
              </Paper>

              {/* Posts */}
              {userPosts.length > 0 ? (
                userPosts.map((post, i) => (
                  <Box key={i} mb={3}>
                    <PostCard post={post} />
                  </Box>
                ))
              ) : (
                <Paper
                  elevation={1}
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    borderRadius: 2,
                    background: '#fff'
                  }}
                >
                  <Typography variant="body1" color="text.secondary">
                    No posts yet. Click the Post button in the sidebar to create your first post!
                  </Typography>
                </Paper>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Profile;
