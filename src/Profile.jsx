import React, { useState, useEffect } from 'react';
import './App.css';
import ResponsiveAppBar from './assets/components/ResponsiveAppBar';
import PostCard from './assets/components/post';
import Sidebar from './assets/components/SideBar';
import AboutSection from './assets/components/AboutSection';
import VisitedCountriesMap from './assets/components/VisitedCountries';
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

// Remove the VisitedCountriesMap component definition from here
// since it's now in its own file

function Profile() {
  // Get posts from context
  const { posts } = usePostContext();
  
  // State to track active tab
  const [activeTab, setActiveTab] = useState(0);
  
  // Handle tab change
  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };
  
  // Debug: Log posts from context when component mounts or posts change
  useEffect(() => {
    console.log('Posts from context:', posts);
  }, [posts]);
  
  // Filter posts for the current user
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

  // Render content based on active tab
  const renderTabContent = () => {
    switch (activeTab) {
      case 0: // Posts
        return userPosts.length > 0 ? (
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
        );
      
      case 1: // Photos/videos
        return (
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
              background: '#fff'
            }}
          >
            <Typography variant="body1" color="text.secondary">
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

      <Box display="flex" >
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

        {/* Main Content - Made wider */}
        <Box
          sx={{
            flexGrow: 1,
            ml: { md: '250px', xs: 0 },
            pt: 2,
            px: { xs: 1, sm: 2, md: 3 },
            maxWidth: { xs: '100%', md: 'calc(100% - 200px)' }, // Increased width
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
            <Box flex={1} width="100%" maxWidth={{ md: 340 }}> {/* Slightly reduced width */}
              <Paper elevation={1} sx={{ borderRadius: 3, overflow: 'hidden' }}>
                <AboutSection user={user} />
              </Paper>
            </Box>

            {/* Right: Feed Section - Made wider */}
            <Box flex={2} minWidth={0}>
              {/* Tabs - modified to keep count beside tabs */}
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
                        mr: 1, // Reduced margin
                      },
                    }}
                  >
                    <Tab label="Posts" />
                    <Tab label="Photos/videos" />
                    <Tab label="Friends" />
                    <Tab label="Visited Countries" />
                  </Tabs>
                  
                  {/* Counter always visible at right */}
                  <Typography variant="body2" color="text.secondary" sx={{ pr: 2 }}>
                    {activeTab === 0 ? `${postCount} posts` : 
                     activeTab === 3 ? `${visitedCountries.length} countries` : ''}
                  </Typography>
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