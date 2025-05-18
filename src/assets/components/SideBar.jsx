// In your Sidebar.jsx file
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
import SearchModal from '../../Search'; // Import the new SearchModal component
import { usePostContext } from '../context/PostContext';

const menuItems = [
  { label: 'Home', icon: <Home />, path: '/feed' },
  // Search is now handled as a modal, not through navigation
  { label: 'Search', icon: <Search />, action: 'openSearch' },
  { label: 'Notification', icon: <Notifications />, path: '/notifications' },
  { label: 'Messages', icon: <Message />, path: '/messages' },
  { label: 'Friend Requests', icon: <PersonAdd />, path: '/friends' },
  // 'Post' is handled separately below
  { label: 'Groups', icon: <Groups />, path: '/groups' },
  { label: 'Saved Posts', icon: <BookmarkBorder />, path: '/saved-posts' },
];

function Sidebar({ page }) {
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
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

  const handleOpenSearchModal = () => {
    setShowSearchModal(true);
  };

  const handleCloseSearchModal = () => {
    setShowSearchModal(false);
  };

  const handleMenuItemClick = (item) => {
    if (item.action === 'openSearch') {
      handleOpenSearchModal();
    } else if (item.path) {
      navigate(item.path);
    }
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
        position: { xs: 'static', sm: 'fixed' },
        top: 60,
        left: 0,
        width: { 
          xs: '0px',
          sm: '60px',
          md: '200px',
          lg: '300px'
        },
        height: 'calc(100vh - 60px)', 
        overflowY: 'auto',
        overflowX: 'hidden',
        bgcolor: 'background.paper',
        zIndex: 100,
        borderRight: '1px solid #dbdbdb',
        transition: 'width 0.3s ease',
        display: { 
          xs: 'none',
          sm: 'block'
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
        {menuItems.map((item) => (
          <ListItem key={item.label} disablePadding>
            <ListItemButton
              selected={
                (item.path && location.pathname === item.path) || 
                (page === 'feed' && item.path === '/feed') || 
                (page === 'profile' && item.path === '/profile') || 
                (page === 'saved-posts' && item.path === '/saved-posts') ||
                (page === 'search' && item.label === 'Search')
              }
              onClick={() => handleMenuItemClick(item)}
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
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText 
                primary={item.label} 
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
      
      {/* Search Modal */}
      <SearchModal
        open={showSearchModal}
        onClose={handleCloseSearchModal}
      />
    </Box>
  );
}

export default Sidebar;