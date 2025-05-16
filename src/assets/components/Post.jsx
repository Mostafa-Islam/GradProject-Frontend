/** @jsxImportSource @emotion/react */
import React, { useState } from 'react';
import {
  Avatar,
  Box,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  IconButton,
  Typography,
  Dialog,
  DialogContent
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import ShareIcon from '@mui/icons-material/Share';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import CloseIcon from '@mui/icons-material/Close';
import { css, keyframes } from '@emotion/react';
import CommentSection from './Comment';

const fadeInOut = keyframes`
  0% { opacity: 0; transform: scale(0.6); }
  30% { opacity: 1; transform: scale(1.4); }
  100% { opacity: 0; transform: scale(1); }
`;

function PostCard({ post }) {
  const { user, time, contentType, contentSrc, text, isFirstPost } = post;
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  // Lift comments state here to persist
  const [comments, setComments] = useState([]);

  let mediaSrc = contentSrc;
  try {
    mediaSrc = contentSrc.startsWith('/') ? require(`${contentSrc}`) : contentSrc;
  } catch { /* ignore */ }

  function timeAgo(date) {
    const now = new Date();
    const past = date;
    const seconds = Math.floor((now - past) / 1000);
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
      if (count > 0) {
        return `${count} ${interval.label}${count !== 1 ? 's' : ''} ago`;
      }
    }
    return 'just now';
  }

  return (
    <>
      <Card sx={{ maxWidth: 600, margin: 'auto', mt: isFirstPost ? 5 : 2, mb: 4, bgcolor: '#fff' }}>
        <Box display="flex" alignItems="center" justifyContent="space-between" px={2} pt={2}>
          <Box display="flex" alignItems="center">
            <Avatar src={user.avatar} />
            <Typography fontWeight="bold" variant="subtitle1" ml={2} color="#000">
              {user.name}
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            {timeAgo(time)}
          </Typography>
        </Box>

        {contentType === 'image' && (
          <>
            <CardContent sx={{ textAlign: 'left' }}>
              <Typography variant="body1" color="#333">{text}</Typography>
            </CardContent>
            <Box
              position="relative"
              onDoubleClick={() => {
                setLiked(true);
                setShowHeart(true);
                setTimeout(() => setShowHeart(false), 800);
              }}
            >
              <CardMedia
                component="img"
                image={mediaSrc}
                alt="post content"
                sx={{ cursor: 'pointer', width: '100%', height: 'auto' }}
              />
              {showHeart && (
                <Box
                  position="absolute"
                  top="43%"
                  left="43%"
                  sx={{ transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}
                  css={css`animation: ${fadeInOut} 0.8s ease-in-out;`}
                >
                  <FavoriteIcon sx={{ fontSize: 80, color: 'red', opacity: 0.7 }} />
                </Box>
              )}
            </Box>
          </>
        )}

        {contentType === 'video' && (
          <>
            <CardContent sx={{ textAlign: 'left' }}>
              <Typography variant="body1" color="#333">{text}</Typography>
            </CardContent>
            <CardMedia
              component="video"
              controls
              src={mediaSrc}
              alt="post video"
              sx={{ cursor: 'pointer' }}
            />
          </>
        )}

        {contentType === 'text' && (
          <CardContent sx={{ textAlign: 'left' }}>
            <Typography variant="body1" color="#333">{text}</Typography>
          </CardContent>
        )}

        <CardActions disableSpacing>
          <IconButton onClick={() => setLiked((val) => !val)} sx={{ color: liked ? 'red' : 'inherit' }}>
            {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <IconButton onClick={() => setShowComments(true)}>
            <ChatBubbleOutlineIcon sx={{ color: '#000' }} />
          </IconButton>
          <IconButton><ShareIcon sx={{ color: '#000' }} /></IconButton>
          <IconButton sx={{ marginLeft: 'auto' }}>
            <BookmarkBorderIcon sx={{ color: '#000' }} />
          </IconButton>
          <IconButton><OpenInFullIcon sx={{ color: '#000' }} /></IconButton>
        </CardActions>
      </Card>

      {/* Comments Dialog */}
      <Dialog
        open={showComments}
        onClose={() => setShowComments(false)}
        maxWidth="sm"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: 0,
            margin: 0,
            backgroundColor: '#fff',
            color: '#000',
            maxHeight: '100vh',
            height: '100vh',
            boxShadow: 'none',
          },
        }}
        BackdropProps={{
          sx: {
            backdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(200,200,200,0.25)',
          },
        }}
      >
        <DialogContent
          sx={{
            p: 3,
            bgcolor: '#fff',
            borderRadius: 0,
            height: '100%',
            overflowY: 'hidden',
            position: 'relative',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <IconButton
            onClick={() => setShowComments(false)}
            sx={{
              color: '#000',
              position: 'absolute',
              top: 16,
              right: 16,
              zIndex: 2,
            }}
          >
            <CloseIcon />
          </IconButton>

          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', pt: 2 }}>
            <Typography variant="h6" align="center" sx={{ mb: 2, fontWeight: 700, color: '#000' }}>
              {user.name}'s Post
            </Typography>
            
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', height: 'calc(100% - 40px)' }}>
              <CommentSection comments={comments} setComments={setComments} />
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default PostCard;