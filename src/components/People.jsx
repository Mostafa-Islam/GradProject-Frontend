import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Avatar, Box, Divider, Link, IconButton, useTheme, CircularProgress } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { friendService } from '../services/networkService';
import FriendButton from './FriendButton';

const friends = [
  { name: 'Mostafa Islam', avatar: '' },
  { name: 'Mohamed Yousry', avatar: '' },
  { name: 'Khalid Osama', avatar: '' },
  { name: 'Mohamed Medhat', avatar: '' },
];

export default function People(props) {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    if (props.type === 'suggestions') {
      setLoading(true);
      friendService.getFriendSuggestions()
        .then(res => {
          setSuggestions(res.data?.data || []);
          setError(null);
          setVisibleCount(5);
        })
        .catch(() => {
          setError('Failed to load suggestions');
          setSuggestions([]);
          setVisibleCount(5);
        })
        .finally(() => setLoading(false));
    }
  }, [props.type]);

  return (
    <Card sx={{ borderRadius: 3, minWidth: 250, margin: 'auto' }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" px={2} py={1}>
        <Typography variant="subtitle1" fontWeight="bold">{props.type === "suggestions" ? "Suggestions +" : "Friends"}</Typography>
      </Box>
      <Divider />
      <CardContent sx={{
        py: 1,
        pb: 0,
        ...(props.type === "suggestions" && {
          height: 250, // fixed height for scroll
          overflowY: 'auto',
          overflowX: 'hidden',
        })
      }}>
        {props.type === "suggestions" ? (
          loading ? (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight={60}>
              <CircularProgress size={24} />
            </Box>
          ) : error ? (
            <Typography color="error" variant="body2">{error}</Typography>
          ) : suggestions.length === 0 ? (
            <Typography variant="body2" color="text.secondary">No suggestions found</Typography>
          ) : (
            suggestions.slice(0, visibleCount).map((s, i, arr) => (
              <Box key={i} display="flex" alignItems="center" mb={i === arr.length - 1 ? 0 : 2}>
                <Avatar src={s.avatar || ''} sx={{ width: 35, height: 35, mr: 1.5 }} />
                <Typography variant="body2" sx={{ flex: 1, textAlign: 'left', ml: 0 }}>{s.name}</Typography>
                <FriendButton targetUserId={s.id || s.userId || s._id} isOwnProfile={false} size="small" />
              </Box>
            ))
          )
        ) : friends.map((s, i) => (
          <Box key={i} display="flex" alignItems="center" mb={1.5}>
            <Avatar src={s.avatar} sx={{ width: 35, height: 35, mr: 1.5 }} />
            <Typography variant="body2">{s.name}</Typography>
          </Box>
        ))}
      </CardContent>
      {props.type === 'suggestions' && suggestions.length > visibleCount && (
        <Box
          textAlign="center"
          py={1}
          sx={isDarkMode ? {
            backgroundColor: '#3a3b3c',
            borderTop: '1px solid #4a4b4c',
            transition: 'background-color 0.3s ease',
            '&:hover': { backgroundColor: '#4a4b4c' }
          } : {
            backgroundColor: '#f6f9ff',
            borderTop: '1px solid #eee'
          }}
        >
          <Link
            href="#"
            underline="hover"
            fontSize={14}
            onClick={e => { e.preventDefault(); setVisibleCount(c => c + 5); }}
            sx={isDarkMode ? {
              color: theme.palette.primary.main,
              fontWeight: 500,
              transition: 'color 0.2s ease',
              '&:hover': { color: '#90caf9' }
            } : {}}
          >
            See More
          </Link>
        </Box>
      )}
    </Card>
  );
}