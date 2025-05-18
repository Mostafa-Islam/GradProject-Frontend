import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  Search,
  Notifications,
  Message,
  PersonAdd,
  AddBox,
  Groups,
  BookmarkBorder,
} from '@mui/icons-material';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import avatarHazem from '../hazem.jpg';
import CreatePost from './CreatePost';
import { usePostContext } from '../context/PostContext';

const menuItems = [
  { label: 'Home', icon: <Home />, path: '/feed' },
  { label: 'Search', icon: <Search />, path: '/search' },
  { label: 'Notification', icon: <Notifications />, path: '/notifications' },
  { label: 'Messages', icon: <Message />, path: '/messages' },
  { label: 'Friend Requests', icon: <PersonAdd />, path: '/friends' },
  // 'Post' is handled separately below
  { label: 'Groups', icon: <Groups />, path: '/groups' },
  { label: 'Saved Posts', icon: <BookmarkBorder />, path: '/saved-posts' },
];

function Sidebar({ page }) {
  const [showCreatePost, setShowCreatePost] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { addPost } = usePostContext();
  const theme = useTheme();

  const handleOpenCreatePost = () => {
    setShowCreatePost(true);
  };

  const handleCloseCreatePost = () => {
    setShowCreatePost(false);
  };

  const handlePostCreated = (newPost) => {
    console.log("Sidebar received new post:", newPost);
    // Use the context to add the new post
    addPost(newPost);
    // Navigate to profile to see the new post
    navigate('/profile');
  };

  return (
    <Box
      sx={{
        position: { xs: 'static', sm: 'fixed' }, // Fixed on larger screens, normal flow on small
        top: 60, // Position below the header
        left: 0,
        width: { 
          xs: '0px',    // Hidden on extra small screens
          sm: '60px',   // Very slim on small screens  
          md: '200px',  // Narrower on medium screens
          lg: '300px'   // Full width on large screens
        },
        height: 'calc(100vh - 60px)', 
        overflowY: 'auto',
        overflowX: 'hidden', // Prevent horizontal scrolling
        bgcolor: 'background.paper',
        zIndex: 100,
        borderRight: '1px solid #dbdbdb',
        transition: 'width 0.3s ease', // Smooth transition effect
        display: { 
          xs: 'none',  // Hidden on xs screens
          sm: 'block'  // Visible from sm and up
        },
        '&::-webkit-scrollbar': {
          width: '4px',
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: '#bdbdbd',
          borderRadius: '4px',
        },
      }}
    >
      <List sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2, pb: 4 }}>
        {menuItems.map(({ label, icon, path }) => (
          <ListItem key={label} disablePadding>
            <ListItemButton
              selected={location.pathname === path || (page === 'feed' && path === '/feed') || (page === 'profile' && path === '/profile') || (page === 'saved-posts' && path === '/saved-posts')}
              onClick={() => navigate(path)}
              sx={{
                borderRadius: '8px',
                mx: 1,
                '&.Mui-selected': {
                  backgroundColor: '#e6f0ff',
                  '&:hover': {
                    backgroundColor: '#d9e6ff',
                  }
                },
                '&:hover': {
                  backgroundColor: '#f0f2f5',
                }
              }}
            >
              <ListItemIcon>{icon}</ListItemIcon>
              {/* Only show text on larger screens */}
              <ListItemText 
                primary={label} 
                sx={{ 
                  display: { xs: 'none', md: 'block' } 
                }} 
              />
            </ListItemButton>
          </ListItem>
        ))}

        {/* Post Button - Special handling for opening the dialog */}
        <ListItem disablePadding>
          <ListItemButton 
            onClick={handleOpenCreatePost}
            sx={{
              borderRadius: '8px',
              mx: 1,
              '&:hover': { 
                backgroundColor: '#f0f2f5',
              },
              '&.Mui-selected': {
                backgroundColor: '#e6f0ff',
                '&:hover': {
                  backgroundColor: '#d9e6ff',
                }
              }
            }}
          >
            <ListItemIcon><AddBox /></ListItemIcon>
            <ListItemText 
              primary="Post" 
              sx={{ 
                display: { xs: 'none', md: 'block' } 
              }} 
            />
          </ListItemButton>
        </ListItem>

        {/* Profile Button */}
        <ListItem disablePadding>
          <ListItemButton
            selected={location.pathname === '/profile' || page === 'profile'}
            onClick={() => navigate('/profile')}
            sx={{
              borderRadius: '8px',
              mx: 1,
              '&.Mui-selected': {
                backgroundColor: '#e6f0ff',
                '&:hover': {
                  backgroundColor: '#d9e6ff',
                }
              },
              '&:hover': {
                backgroundColor: '#f0f2f5',
              }
            }}
          >
            <ListItemIcon>
              <Avatar
                alt="Profile"
                src={avatarHazem}
                sx={{ width: 24, height: 24 }}
              />
            </ListItemIcon>
            <ListItemText 
              primary="Profile" 
              sx={{ 
                display: { xs: 'none', md: 'block' } 
              }} 
            />
          </ListItemButton>
        </ListItem>
      </List>

      {/* Create Post Dialog */}
      <CreatePost 
        open={showCreatePost} 
        onClose={handleCloseCreatePost} 
        onPostCreated={handlePostCreated} 
      />
    </Box>
  );
}

export default Sidebar;