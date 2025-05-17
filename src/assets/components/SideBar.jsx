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
  Menu,
} from '@mui/icons-material';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider,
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
];

function Sidebar({ page }) {
  const [showCreatePost, setShowCreatePost] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { addPost } = usePostContext();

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
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: 'background.paper',
      }}
    >
      <Box>
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
          {menuItems.map(({ label, icon, path }) => (
            <ListItem key={label} disablePadding>
              <ListItemButton
                selected={location.pathname === path || (page === 'feed' && path === '/feed') || (page === 'profile' && path === '/profile')}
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
                <ListItemText primary={label} />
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
              <ListItemText primary="Post" />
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
              <ListItemText primary="Profile" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>

      <Box>
        <Divider />
        <List>
          <ListItem disablePadding>
            <ListItemButton
              sx={{
                borderRadius: '8px',
                mx: 1,
                '&:hover': {
                  backgroundColor: '#f0f2f5',
                }
              }}
            >
              <ListItemIcon>
                <Menu />
              </ListItemIcon>
              <ListItemText primary="More" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>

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