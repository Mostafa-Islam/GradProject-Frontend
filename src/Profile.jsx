import React, { useState, useEffect } from 'react';
import './App.css';
import ResponsiveAppBar from './assets/components/ResponsiveAppBar';
import PostCard from './assets/components/Post';
import Sidebar from './assets/components/SideBar';
import AboutSection from './assets/components/AboutSection';
import VisitedCountriesMap from './assets/components/VisitedCountries';
import UserAvatar from './assets/components/UserAvatar';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  IconButton,
  useTheme
} from '@mui/material';
import postKhalid from './assets/postKhalid.jpg'
import { usePostContext } from './assets/context/PostContext';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { useUserContext } from './assets/context/UserContext';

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
    postKhalid
  ]
};

// Sample list of visited countries (ISO codes)
const visitedCountries = [
  "EG", // Egypt
  "US", // United States
  "JP", // Japan
  "FR", // France
  "IT", // Italy
  "ES", // Spain
  "GB", // United Kingdom
  "DE", // Germany
  "TH", // Thailand
  "AU", // Australia
  "TR", // Turkey
  "GR", // Greece
  "RU",
];

function Profile() {
  const { posts } = usePostContext();
  const { coverPhoto, updateCoverPhoto } = useUserContext();
  const theme = useTheme();
  
  // State to track active tab
  const [activeTab, setActiveTab] = useState(0);
  
  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  
  // Filter posts for the current user
  const userPosts = posts.filter(post => {
    // Check for typical names from new posts or the current user
    const isUserPost = 
      post.user.name === 'You' || 
      post.user.name === 'Mohamed Hazem' || 
      post.user.name === user.name;
    
    return isUserPost;
  });
  
  // Post count
  const postCount = userPosts.length;
  const { deletePost } = usePostContext();

  // Debug log for posts
  console.log('Profile: Current user posts:', userPosts);

  // Handle post update
  const handlePostUpdate = (updatedPost, action) => {
    console.log('Profile: Post update received:', { updatedPost, action });
    if (action === 'delete') {
      console.log('Profile: Deleting post with ID:', updatedPost.id);
      if (!updatedPost.id) {
        console.error('Profile: No post ID provided for deletion');
        return;
      }
      deletePost(updatedPost.id);
    }
  };

  // Render content based on active tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 0: // Posts
        return userPosts.length > 0 ? (
          userPosts.map((post, i) => (
            <Box key={post.id || i} mb={3}>
              <PostCard 
                post={post} 
                onPostUpdated={handlePostUpdate}
              />
            </Box>
          ))
        ) : (
          <Paper
            elevation={1}
            sx={{
              p: 4,
              textAlign: 'center',
              borderRadius: 2,
              bgcolor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
              color: theme.palette.mode === 'dark' ? '#fff' : 'text.secondary',
              border: theme.palette.mode === 'dark' ? '1px solid #3a3b3c' : 'none'
            }}
          >
            <Typography 
              variant="body1" 
              sx={{ 
                color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'text.secondary'
              }}
            >
              No posts yet. Click the Post button in the sidebar to create your first post!
            </Typography>
          </Paper>
        );
      
      case 1: // Photos/videos
        return (
          <Paper
            elevation={1}
            sx={{
              p: 4,
              textAlign: 'center',
              borderRadius: 2,
              bgcolor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
              color: theme.palette.mode === 'dark' ? '#fff' : 'text.secondary',
              border: theme.palette.mode === 'dark' ? '1px solid #3a3b3c' : 'none'
            }}
          >
            <Typography 
              variant="body1" 
              sx={{ 
                color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'text.secondary'
              }}
            >
              Photos and videos will appear here
            </Typography>
          </Paper>
        );
      
      case 2: // Friends
        return (
          <Paper
            elevation={1}
            sx={{
              p: 4,
              textAlign: 'center',
              borderRadius: 2,
              bgcolor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
              color: theme.palette.mode === 'dark' ? '#fff' : 'text.secondary',
              border: theme.palette.mode === 'dark' ? '1px solid #3a3b3c' : 'none'
            }}
          >
            <Typography 
              variant="body1" 
              sx={{ 
                color: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.7)' : 'text.secondary'
              }}
            >
              Friends will appear here
            </Typography>
          </Paper>
        );
      
      case 3: // Visited Countries
        return <VisitedCountriesMap visitedCountries={visitedCountries} />;
      
      default:
        return null;
    }
  };

  return (
    <>
      <title>Profile</title>
      <ResponsiveAppBar />

      <Box display="flex" bgcolor="#fffff" sx={{ 
        bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined
      }}>
        {/* Left Sidebar */}
        <Box
          sx={{
            width: 250,
            display: { xs: 'none', md: 'block' },
            position: 'sticky',
            top: 64,
            height: 'calc(100vh - 64px)',
            overflowY: 'auto',
            bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined
          }}
        >
          <Sidebar page="profile"/>
        </Box>
        
        {/* Main Content */}
        <Box
          sx={{
            ml: { md: '40px', xs: 0 },
            pt: { xs: 1, sm: 2 },
            px: { xs: 1, sm: 2, md: 3 },
            maxWidth: { xs: '100%', md: 'calc(100% - 200px)' },
            width: '100%',
            mx: 'auto',
            bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined
          }}
        >
          {/* Cover Photo */}
          <Box
            sx={{
              backgroundImage: `url(${coverPhoto})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              height: { xs: 280, sm: 320, md: 360 },
              borderRadius: 3,
              position: 'relative',
              mb: 6,
              mt: { xs: 6, sm: 7 },
              '&:hover .cover-photo-edit': {
                opacity: 1,
              },
            }}
          >
            {/* Cover Photo Edit Button */}
            <Box
              className="cover-photo-edit"
              sx={{
                position: 'absolute',
                bottom: 16,
                right: 16,
                opacity: 0,
                transition: 'opacity 0.2s',
                backgroundColor: 'rgba(0, 0, 0, 0.6)',
                borderRadius: '50%',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                },
              }}
            >
              <input
                type="file"
                accept="image/*"
                id="cover-photo-input"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      updateCoverPhoto(reader.result);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
              <IconButton
                onClick={() => document.getElementById('cover-photo-input').click()}
                sx={{ color: 'white' }}
              >
                <PhotoCameraIcon />
              </IconButton>
            </Box>

            <Box
              className="cover-photo"
              sx={{
                position: 'absolute',
                bottom: -60,
                left: '16%',
                transform: 'translateX(-50%)',
                border: '4px solid white',
                borderRadius: '50%',
                boxShadow: 3,
                '&:hover .profile-photo-edit': {
                  opacity: 1,
                },
              }}
            >
              <UserAvatar size={120} allowChange={true} />
            </Box>
          </Box>

          {/* Layout */}
          <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={2} flexWrap="wrap">
            {/* Left: About Section */}
            <Box flex={1} width="100%" maxWidth={{ md: 340 }}>
              <Paper 
                elevation={1} 
                sx={{ 
                  borderRadius: 3, 
                  overflow: 'hidden',
                  bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined
                }}
              >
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
                  bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined
                }}
              >
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  width: '100%',
                  justifyContent: 'space-between',
                }}>
                  <Tabs
                    value={activeTab}
                    onChange={handleTabChange}
                    textColor="primary"
                    indicatorColor="primary"
                    sx={{
                      '& .MuiTab-root': {
                        textTransform: 'none',
                        fontWeight: 600,
                        fontSize: '16px',
                        mr: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 0.5
                      },
                    }}
                  >
                    <Tab 
                      label={
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <Typography>Posts</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {postCount}
                          </Typography>
                        </Box>
                      } 
                    />
                    <Tab 
                      label={
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <Typography>Photos/videos</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {user.photos.length}
                          </Typography>
                        </Box>
                      } 
                    />
                    <Tab 
                      label={
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <Typography>Friends</Typography>
                          <Typography variant="caption" color="text.secondary">
                            0
                          </Typography>
                        </Box>
                      } 
                    />
                    <Tab 
                      label={
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <Typography>Visited Countries</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {visitedCountries.length}
                          </Typography>
                        </Box>
                      } 
                    />
                  </Tabs>
                </Box>
              </Paper>

              {/* Content based on selected tab */}
              {renderTabContent()}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default Profile;