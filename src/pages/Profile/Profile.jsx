import React, { useState, useEffect } from 'react';
import '../../App.css';
import ResponsiveAppBar from '../../components/ResponsiveAppBar';
import PostCard from '../../components/Post';
import Sidebar from '../../components/SideBar';
import AboutSection from '../../components/AboutSection';
import VisitedCountriesMap from '../../components/VisitedCountries';
import UserAvatar from '../../components/UserAvatar';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  IconButton,
  useTheme
} from '@mui/material';
import postKhalid from '../../assets/images/postKhalid.jpg'
import { usePostContext } from '../../context/PostContext';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { useUserContext } from '../../context/UserContext';
import LeftSider from '../../components/LeftSider';

const user = {
  name: 'Mohamed Hazem',
  username: 'MohamedHazem',
  bio: `A passionate traveler and adventure seeker. 🌍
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
const initialVisitedCountries = [
  "EG", "US", "JP", "FR", "IT", "ES", "GB", "DE", "TH", "AU", "TR", "GR", "RU",
];

function Profile() {
  const { posts } = usePostContext();
  const { coverPhoto, updateCoverPhoto } = useUserContext();
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState(0);
  const [visitedCountries, setVisitedCountries] = useState(initialVisitedCountries);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const addVisitedCountry = (countryCode) => {
    if (!visitedCountries.includes(countryCode)) {
      setVisitedCountries([...visitedCountries, countryCode]);
    }
  };

  const removeVisitedCountry = (countryCode) => {
    setVisitedCountries(visitedCountries.filter(code => code !== countryCode));
  };

  // Filter posts for the current user
  const userPosts = posts.filter(post => (
    post.user.name === 'You' ||
    post.user.name === 'Mohamed Hazem' ||
    post.user.name === user.name
  ));
  const postCount = userPosts.length;
  const { deletePost } = usePostContext();

  const handlePostUpdate = (updatedPost, action) => {
    if (action === 'delete' && updatedPost.id) {
      deletePost(updatedPost.id);
    }
  };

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
            <Typography variant="body1">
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
            <Typography variant="body1">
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
            <Typography variant="body1">
              Friends will appear here
            </Typography>
          </Paper>
        );

      case 3: // Visited Countries
        return (
          <Box>
            <VisitedCountriesMap 
              visitedCountries={visitedCountries} 
              onAddCountry={addVisitedCountry}
              onRemoveCountry={removeVisitedCountry}
            />
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <title>Profile</title>
      <ResponsiveAppBar />

      <Box display="flex" sx={{
        bgcolor: theme.palette.mode === 'dark' ? '#242526' : undefined,
        maxWidth: 1280,
        margin: '0 auto',
        padding: '2rem',
        textAlign: 'center',
      }}>
        {/* Left Sidebar */}
        <LeftSider>
          <Sidebar page="profile" />
        </LeftSider>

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

            {/* Profile Photo with white circular frame */}
            <Box
              className="cover-photo"
              sx={{
                position: 'absolute',
                bottom: -60,
                left: '16%',
                transform: 'translateX(-50%)',
                width: 115,
                height: 115,
                borderRadius: '50%',
                border: '5px solid #fff',
                background: '#fff',
                boxShadow: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 2,
                '&:hover .profile-photo-edit': {
                  opacity: 1,
                },
              }}
            >
              <UserAvatar size={110} allowChange={true} />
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
                      '& .MuiTabs-indicator': {
                        transition: 'all 0.2s ease-in-out'
                      }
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