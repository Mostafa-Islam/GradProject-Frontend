import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Dialog,
  IconButton,
  Typography,
  Avatar,
  Button,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  TextField,
  InputAdornment,
  alpha,
  useTheme,
  styled,
  Slide
} from '@mui/material';
import {
  PersonAdd,
  Close as CloseIcon,
  Search,
  Clear,
  Check
} from '@mui/icons-material';

const FriendRequestsDialog = styled(Dialog)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '& .MuiPaper-root': {
    width: '680px',
    maxWidth: '95%',
    height: '85vh',
    maxHeight: '950px',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 12px 28px rgba(0, 0, 0, 0.2)',
    margin: '40px auto',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    backgroundColor: theme.palette.background.paper,
  },
  '& .MuiBackdrop-root': {
    backgroundColor: theme.palette.mode === 'dark' 
      ? 'rgba(0, 0, 0, 0.7)' 
      : 'rgba(255, 255, 255, 0.5)',
    backdropFilter: 'blur(8px)'
  }
}));

const SearchInput = styled(TextField)(({ theme }) => ({
  '& .MuiInputBase-root': {
    borderRadius: 50,
    backgroundColor: theme.palette.mode === 'dark' 
      ? alpha(theme.palette.common.white, 0.08)
      : alpha(theme.palette.common.black, 0.04),
    transition: theme.transitions.create([
      'background-color',
      'box-shadow',
    ]),
    '&:hover': {
      backgroundColor: theme.palette.mode === 'dark' 
        ? alpha(theme.palette.common.white, 0.12)
        : alpha(theme.palette.common.black, 0.06),
    },
    '&.Mui-focused': {
      backgroundColor: theme.palette.mode === 'dark' 
        ? alpha(theme.palette.common.white, 0.12)
        : alpha(theme.palette.common.black, 0.06),
      boxShadow: `0 0 0 1px ${theme.palette.primary.main}`,
    },
  },
  '& .MuiOutlinedInput-notchedOutline': {
    border: 'none',
  },
}));

const SlideTransition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="down" ref={ref} {...props} />;
});

const EmptyState = ({ message, subtitle, icon }) => (
  <Box sx={{ 
    display: 'flex', 
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    p: 4,
    height: '60%',
    minHeight: 200
  }}>
    {icon}
    <Typography variant="h6" gutterBottom>
      {message}
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', maxWidth: 300 }}>
      {subtitle}
    </Typography>
  </Box>
);

function FriendRequests({ open, onClose, onRequestCountChange }) {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  // Sample friend requests data
  const [friendRequests, setFriendRequests] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      mutualFriends: 12,
      time: "2 hours ago"
    },
    {
      id: 2,
      name: "Michael Chen",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      mutualFriends: 8,
      time: "5 hours ago"
    },
    {
      id: 3,
      name: "Emma Wilson",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
      mutualFriends: 15,
      time: "1 day ago"
    },
    {
      id: 4,
      name: "James Rodriguez",
      avatar: "https://randomuser.me/api/portraits/men/22.jpg",
      mutualFriends: 24,
      time: "3 hours ago"
    },
    {
      id: 5,
      name: "Sophia Kim",
      avatar: "https://randomuser.me/api/portraits/women/29.jpg",
      mutualFriends: 7,
      time: "8 hours ago"
    },
    {
      id: 6,
      name: "David Patel",
      avatar: "https://randomuser.me/api/portraits/men/45.jpg",
      mutualFriends: 19,
      time: "12 hours ago"
    },
    {
      id: 7,
      name: "Olivia Martinez",
      avatar: "https://randomuser.me/api/portraits/women/33.jpg",
      mutualFriends: 31,
      time: "1 day ago"
    },
    {
      id: 8,
      name: "Alexander Wong",
      avatar: "https://randomuser.me/api/portraits/men/67.jpg",
      mutualFriends: 14,
      time: "4 hours ago"
    },
    {
      id: 9,
      name: "Isabella Thompson",
      avatar: "https://randomuser.me/api/portraits/women/55.jpg",
      mutualFriends: 27,
      time: "6 hours ago"
    },
    {
      id: 10,
      name: "Lucas Anderson",
      avatar: "https://randomuser.me/api/portraits/men/89.jpg",
      mutualFriends: 9,
      time: "9 hours ago"
    }
  ]);

  useEffect(() => {
    onRequestCountChange?.(friendRequests.length);
  }, [friendRequests.length, onRequestCountChange]);

  const handleClearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  const handleAcceptRequest = (id) => {
    setFriendRequests(prev => prev.filter(request => request.id !== id));
  };

  const handleDeclineRequest = (id) => {
    setFriendRequests(prev => prev.filter(request => request.id !== id));
  };

  const filteredRequests = friendRequests.filter(request =>
    request.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <FriendRequestsDialog
      open={open}
      onClose={onClose}
      TransitionComponent={SlideTransition}
      keepMounted
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Header */}
        <Box sx={{
            position: 'sticky', 
            top: 0, 
            zIndex: 2,
            bgcolor: 'background.paper',
            borderBottom: 1, 
            borderColor: 'divider',
            px: 2,
            py: 1.5
          }}>
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
            <Box display="flex" alignItems="center">
              <PersonAdd sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6">Friend Requests</Typography>
              <Typography variant="caption" sx={{ ml: 1, color: 'text.secondary' }}>
                ({friendRequests.length} new)
              </Typography>
            </Box>
            <IconButton
              size="small"
              onClick={onClose}
              sx={{
                color: theme.palette.text.secondary,
                background: alpha(theme.palette.text.primary, 0.05),
                '&:hover': {
                  background: alpha(theme.palette.text.primary, 0.12),
                  color: theme.palette.error.main
                }
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
          
          <SearchInput
            fullWidth
            size="small"
            placeholder="Search friend requests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoComplete="off"
            inputRef={searchInputRef}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton onClick={handleClearSearch} edge="end" size="small">
                    <Clear fontSize="small" />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
        </Box>

        {/* Content */}
        <Box sx={{
            flex: 1,
            overflowY: 'auto',
            maxHeight: 'calc(85vh - 150px)',
            background: theme.palette.background.paper,
            '&::-webkit-scrollbar': { width: 8 },
            '&::-webkit-scrollbar-track': { 
              background: alpha(theme.palette.text.primary, 0.05),
              borderRadius: 4 
            },
            '&::-webkit-scrollbar-thumb': { 
              background: alpha(theme.palette.text.primary, 0.2),
              borderRadius: 4,
              '&:hover': {
                background: alpha(theme.palette.text.primary, 0.3),
              }
            },
        }}>
          {filteredRequests.length === 0 ? (
            searchQuery ? (
              <EmptyState
                message="No matching requests"
                subtitle={`No friend requests found for "${searchQuery}"`}
                icon={<Search sx={{ fontSize: 60, color: 'text.secondary', opacity: 0.4, mb: 2 }} />}
              />
            ) : (
              <EmptyState
                message="No friend requests"
                subtitle="You don't have any pending friend requests at the moment."
                icon={<PersonAdd sx={{ fontSize: 60, color: 'text.secondary', opacity: 0.4, mb: 2 }} />}
              />
            )
          ) : (
            <List disablePadding sx={{ p: 1 }}>
              {filteredRequests.map((request) => (
                <ListItem
                  key={request.id}
                  sx={{
                    py: 2,
                    px: 1.5,
                    mb: 0.5,
                    borderRadius: 2,
                    backgroundColor: alpha(theme.palette.primary.main, 0.05),
                    position: 'relative',
                    transition: 'background 0.2s',
                    '&:hover': {
                      backgroundColor: alpha(theme.palette.primary.main, 0.10),
                      cursor: 'pointer'
                    }
                  }}
                >
                  <ListItemAvatar>
                    <Box sx={{ position: 'relative' }}>
                      <Avatar
                        src={request.avatar}
                        alt={request.name}
                        sx={{
                          width: 48,
                          height: 48,
                          border: `2px solid ${alpha(theme.palette.primary.main, 0.10)}`,
                        }}
                      />
                      {/* Icon circle at bottom right */}
                      <Box sx={{
                        position: 'absolute',
                        bottom: -4,
                        right: -4,
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor: theme.palette.background.paper,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        border: '2px solid',
                        borderColor: theme.palette.background.paper,
                        zIndex: 2
                      }}>
                        <PersonAdd fontSize="small" sx={{ color: theme.palette.primary.main }} />
                      </Box>
                    </Box>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          {request.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {request.mutualFriends} mutual friends
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {request.time}
                        </Typography>
                      </Box>
                    }
                  />
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={<Check />}
                      onClick={() => handleAcceptRequest(request.id)}
                      sx={{
                        borderRadius: 6,
                        textTransform: 'none',
                        bgcolor: 'primary.main',
                        fontWeight: 600,
                        boxShadow: 'none',
                        '&:hover': {
                          bgcolor: 'primary.dark',
                        }
                      }}
                    >
                      Accept
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<CloseIcon />}
                      onClick={() => handleDeclineRequest(request.id)}
                      sx={{
                        borderRadius: 6,
                        textTransform: 'none',
                        borderColor: 'divider',
                        color: 'text.secondary',
                        fontWeight: 600,
                        '&:hover': {
                          borderColor: theme.palette.error.main,
                          color: theme.palette.error.main,
                          bgcolor: alpha(theme.palette.error.main, 0.1)
                        }
                      }}
                    >
                      Decline
                    </Button>
                  </Box>
                </ListItem>
              ))}
            </List>
          )}
        </Box>

        {/* Footer */}
        <Box sx={{
          p: 2,
          borderTop: 1,
          borderColor: 'divider',
          bgcolor: theme.palette.background.paper  // <--- THIS IS THE CHANGE!
        }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={onClose}
            sx={{
              borderRadius: 6,
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            Close
          </Button>
        </Box>
      </Box>
    </FriendRequestsDialog>
  );
}

export default FriendRequests;