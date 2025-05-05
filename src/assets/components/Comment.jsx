/** @jsxImportSource @emotion/react */
import React, { useState } from 'react';
import { Box, Avatar, Typography, CardContent, IconButton } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';

function timeAgo(date) {
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);
  const intervals = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'week', seconds: 604800 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
    { label: 'second', seconds: 1 },
  ];
  for (const interval of intervals) {
    const count = Math.floor(seconds / interval.seconds);
    if (count > 0) return `${count} ${interval.label}${count !== 1 ? 's' : ''} ago`;
  }
  return 'just now';
}

function CommentSection() {
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([]);

  const handlePostComment = () => {
    if (commentText.trim()) {
      const newComment = {
        id: Date.now(),
        user: { name: 'You', avatar: '/default-avatar.png' },
        text: commentText.trim(),
        time: new Date(),
        liked: false,
      };
      setComments([...comments, newComment]);
      setCommentText('');
    }
  };

  const toggleLike = (id) => {
    setComments((prev) =>
      prev.map((comment) =>
        comment.id === id ? { ...comment, liked: !comment.liked } : comment
      )
    );
  };

  return (
    <CardContent sx={{ textAlign: 'left', pt: 0 }}>
      <Box display="flex" gap={1} mb={2}>
        <input
          type="text"
          value={commentText}
          placeholder="Write a comment..."
          onChange={(e) => setCommentText(e.target.value)}
          style={{
            flex: 1,
            padding: '8px',
            borderRadius: '8px',
            border: '1px solid #ccc',
          }}
        />
        <button
          onClick={handlePostComment}
          style={{
            padding: '8px 12px',
            border: 'none',
            backgroundColor: '#1976d2',
            color: 'white',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          Post
        </button>
      </Box>

      {comments.map((comment) => (
        <Box key={comment.id} display="flex" gap={1} mb={2}>
          <Avatar src={comment.user.avatar} sx={{ width: 30, height: 30 }} />
          <Box flex={1}>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography fontWeight="bold" variant="body2">{comment.user.name}</Typography>
              <Typography variant="caption" color="text.secondary">{timeAgo(comment.time)}</Typography>
            </Box>
            <Typography variant="body2" sx={{ mt: 0.5 }}>{comment.text}</Typography>
            <Box display="flex" gap={2} alignItems="center" mt={0.5}>
              <IconButton
                onClick={() => toggleLike(comment.id)}
                sx={{ padding: 0 }}
              >
                {comment.liked ? 
                <FavoriteIcon
                  sx={{
                    color: comment.liked ? 'red' : 'white',
                    width: 20,
                    height: 20,
                  }}
                /> : <FavoriteBorderIcon sx={{width: 20,
                    height: 20,}} />}
              </IconButton>
              <Typography variant="caption" sx={{ cursor: 'pointer' }}>Reply</Typography>
            </Box>
          </Box>
        </Box>
      ))}
    </CardContent>
  );
}

export default CommentSection;
