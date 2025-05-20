import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Home, Search, Message, PersonAdd, AddBox, Groups, BookmarkBorder,
  NotificationsNone,
} from '@mui/icons-material';
import {
  Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Avatar, Badge
} from '@mui/material';
import avatarHazem from '../hazem.jpg';
import CreatePost from './CreatePost';
import SearchModal from '../../Search';
import { usePostContext } from '../context/PostContext';
import { useNotification } from '../context/NotificationContext';

function Sidebar({ page }) {
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const { addPost } = usePostContext();
  const { unreadCount, openNotificationModal } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();
  
  const handleOpenCreatePost = () => setShowCreatePost(true);
  const handleCloseCreatePost = () => setShowCreatePost(false);
  const handleOpenSearchModal = () => setShowSearchModal(true);
  const handleCloseSearchModal = () => setShowSearchModal(false);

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
        display: { xs: 'none', sm: 'block' },
        '&::-webkit-scrollbar': { width: '4px' },
        '&::-webkit-scrollbar-thumb': { backgroundColor: '#bdbdbd', borderRadius: '4px' },
      }}
    >
      <List sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2, pb: 4 }}>
        {/* Home */}
        <ListItem disablePadding>
          <ListItemButton
            selected={location.pathname === '/feed' || page === 'feed'}
            onClick={() => navigate('/feed')}
            sx={{
              borderRadius: '8px',
              mx: 1,
              '&.Mui-selected': { backgroundColor: '#e6f0ff', '&:hover': { backgroundColor: '#d9e6ff' } },
              '&:hover': { backgroundColor: '#f0f2f5' },
            }}
          >
            <ListItemIcon><Home /></ListItemIcon>
            <ListItemText primary="Home" sx={{ display: { xs: 'none', md: 'block' } }}/>
          </ListItemButton>
        </ListItem>
        
        {/* Search */}
        <ListItem disablePadding>
          <ListItemButton
            selected={page === 'search'}
            onClick={handleOpenSearchModal}
            sx={{
              borderRadius: '8px', mx: 1,
              '&.Mui-selected': { backgroundColor: '#e6f0ff', '&:hover': { backgroundColor: '#d9e6ff' } },
              '&:hover': { backgroundColor: '#f0f2f5' },
            }}>
            <ListItemIcon><Search /></ListItemIcon>
            <ListItemText primary="Search" sx={{ display: { xs: 'none', md: 'block' } }}/>
          </ListItemButton>
        </ListItem>
        
        {/* Notification */}
        <ListItem disablePadding>
          <ListItemButton
            onClick={openNotificationModal} // Direct call to open the modal
            sx={{
              borderRadius: '8px',
              mx: 1,
              '&.Mui-selected': { backgroundColor: '#e6f0ff', '&:hover': { backgroundColor: '#d9e6ff' } },
              '&:hover': { backgroundColor: '#f0f2f5' },
            }}
          >
            <ListItemIcon>
              <Badge
                badgeContent={unreadCount}
                color="error"
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: '#FF4458',
                    color: 'white',
                    fontWeight: 700,
                    minWidth: '18px',
                    height: '18px',
                    fontSize: '11px'
                  }
                }}
              >
                <NotificationsNone />
              </Badge>
            </ListItemIcon>
            <ListItemText primary="Notification" sx={{ display: { xs: 'none', md: 'block' } }}/>
          </ListItemButton>
        </ListItem>
        
        {/* Messages */}
        <ListItem disablePadding>
          <ListItemButton
            selected={location.pathname === '/messages'}
            onClick={() => navigate('/messages')}
            sx={{
              borderRadius: '8px',
              mx: 1,
              '&.Mui-selected': { backgroundColor: '#e6f0ff', '&:hover': { backgroundColor: '#d9e6ff' } },
              '&:hover': { backgroundColor: '#f0f2f5' },
            }}
          >
            <ListItemIcon><Message /></ListItemIcon>
            <ListItemText primary="Messages" sx={{ display: { xs: 'none', md: 'block' } }}/>
          </ListItemButton>
        </ListItem>
        
        {/* Friend Requests */}
        <ListItem disablePadding>
          <ListItemButton
            selected={location.pathname === '/friends'}
            onClick={() => navigate('/friends')}
            sx={{
              borderRadius: '8px',
              mx: 1,
              '&.Mui-selected': { backgroundColor: '#e6f0ff', '&:hover': { backgroundColor: '#d9e6ff' } },
              '&:hover': { backgroundColor: '#f0f2f5' },
            }}
          >
            <ListItemIcon><PersonAdd /></ListItemIcon>
            <ListItemText primary="Friend Requests" sx={{ display: { xs: 'none', md: 'block' } }}/>
          </ListItemButton>
        </ListItem>
        
        {/* Groups */}
        <ListItem disablePadding>
          <ListItemButton
            selected={location.pathname === '/groups'}
            onClick={() => navigate('/groups')}
            sx={{
              borderRadius: '8px',
              mx: 1,
              '&.Mui-selected': { backgroundColor: '#e6f0ff', '&:hover': { backgroundColor: '#d9e6ff' } },
              '&:hover': { backgroundColor: '#f0f2f5' },
            }}
          >
            <ListItemIcon><Groups /></ListItemIcon>
            <ListItemText primary="Groups" sx={{ display: { xs: 'none', md: 'block' } }}/>
          </ListItemButton>
        </ListItem>
        
        {/* Saved Posts */}
        <ListItem disablePadding>
          <ListItemButton
            selected={location.pathname === '/saved-posts'}
            onClick={() => navigate('/saved-posts')}
            sx={{
              borderRadius: '8px',
              mx: 1,
              '&.Mui-selected': { backgroundColor: '#e6f0ff', '&:hover': { backgroundColor: '#d9e6ff' } },
              '&:hover': { backgroundColor: '#f0f2f5' },
            }}
          >
            <ListItemIcon><BookmarkBorder /></ListItemIcon>
            <ListItemText primary="Saved Posts" sx={{ display: { xs: 'none', md: 'block' } }}/>
          </ListItemButton>
        </ListItem>
        
        {/* Post Button */}
        <ListItem disablePadding>
          <ListItemButton
            onClick={handleOpenCreatePost}
            sx={{
              borderRadius: '8px', mx: 1,
              '&:hover': { backgroundColor: '#f0f2f5' },
              '&.Mui-selected': { backgroundColor: '#e6f0ff', '&:hover': { backgroundColor: '#d9e6ff' } }
            }}>
            <ListItemIcon><AddBox /></ListItemIcon>
            <ListItemText primary="Post" sx={{ display: { xs: 'none', md: 'block' } }}/>
          </ListItemButton>
        </ListItem>
        
        {/* Profile Button */}
        <ListItem disablePadding>
          <ListItemButton
            selected={location.pathname === '/profile' || page === 'profile'}
            onClick={() => navigate('/profile')}
            sx={{
              borderRadius: '8px', mx: 1,
              '&.Mui-selected': { backgroundColor: '#e6f0ff', '&:hover': { backgroundColor: '#d9e6ff' } },
              '&:hover': { backgroundColor: '#f0f2f5' }
            }}>
            <ListItemIcon>
              <Avatar alt="Profile" src={avatarHazem} sx={{ width: 24, height: 24 }} />
            </ListItemIcon>
            <ListItemText primary="Profile" sx={{ display: { xs: 'none', md: 'block' } }}/>
          </ListItemButton>
        </ListItem>
      </List>

      {/* Create Post Dialog */}
      <CreatePost
        open={showCreatePost}
        onClose={handleCloseCreatePost}
        onPostCreated={(newPost) => {
          addPost(newPost);
          navigate('/profile');
        }}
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