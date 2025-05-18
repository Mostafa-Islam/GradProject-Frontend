/** @jsxImportSource @emotion/react */
import React, { useState, useEffect } from 'react';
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
import BookmarkIcon from '@mui/icons-material/Bookmark';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import CloseIcon from '@mui/icons-material/Close';
import { css, keyframes } from '@emotion/react';
import CommentSection from './Comment';
import { useSavedPostContext } from '../context/SavedPostContext'; // Ensure correct path

const fadeInOut = keyframes`
  0% { opacity: 0; transform: scale(0.6); }
  30% { opacity: 1; transform: scale(1.4); }
  100% { opacity: 0; transform: scale(1); }
`;

const MAX_TEXT_LENGTH = 150;

function PostCard({ post }) {
  const { user, time, contentType, contentSrc, text, isFirstPost, likeCount: initialLikeCount = 0 } = post;
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [showComments, setShowComments] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [expandedView, setExpandedView] = useState(false);
  const [expandedText, setExpandedText] = useState(false);
  const [comments, setComments] = useState([]);
  
  // Use the saved post context
  const { savedPosts, addSavedPost, removeSavedPost } = useSavedPostContext();
  
  // Ensure post has a consistent ID
  const postWithId = React.useMemo(() => ({
    ...post,
    id: post.id || `post-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
  }), [post]);
  
  // Track saved state with useState and useEffect to ensure it's updated when savedPosts changes
  const [isSaved, setIsSaved] = useState(false);
  
  useEffect(() => {
    if (savedPosts) {
      const isPostSaved = savedPosts.some(savedPost => 
        savedPost.id === postWithId.id || 
        (savedPost.contentSrc === postWithId.contentSrc && savedPost.time === postWithId.time)
      );
      setIsSaved(isPostSaved);
    }
  }, [savedPosts, postWithId.id, postWithId.contentSrc, postWithId.time]);

  const isTextLong = text.length > MAX_TEXT_LENGTH;

  const getTotalCommentCount = () => {
    let total = comments.length;
    comments.forEach(comment => {
      if (comment.replies && Array.isArray(comment.replies)) {
        total += comment.replies.length;
      }
    });
    return total;
  };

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

  const handleLike = () => {
    const newLiked = !liked;
    setLiked(newLiked);
    setLikeCount(prevCount => newLiked ? prevCount + 1 : Math.max(0, prevCount - 1));
  };

  const handleDoubleClick = () => {
    if (!liked) {
      setLiked(true);
      setLikeCount(prevCount => prevCount + 1);
    }
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 800);
  };

  const handleExpandClick = () => {
    setExpandedView(true);
  };

  const handleSeeMore = (e) => {
    e.preventDefault();
    setExpandedText(true);
  };

  // Toggle save/unsave functionality
  const handleSavePost = () => {
    console.log("Save button clicked, current state:", isSaved);
    console.log("Post to save/unsave:", postWithId);
    
    if (isSaved) {
      // If already saved, remove it
      console.log("Removing post from saved:", postWithId.id);
      removeSavedPost(postWithId);
    } else {
      // If not saved, add it
      console.log("Adding post to saved:", postWithId);
      addSavedPost(postWithId);
    }
  };

  const renderText = (fullText, inExpandedView = false) => {
    if (!isTextLong || expandedText || inExpandedView) {
      return (
        <Typography variant="body1" color="#333">
          {fullText}
        </Typography>
      );
    } else {
      return (
        <Typography variant="body1" color="#333">
          {fullText.substring(0, MAX_TEXT_LENGTH)}
          {fullText.length > MAX_TEXT_LENGTH && '... '}
          <Box
            component="span"
            onClick={handleSeeMore}
            sx={{
              color: 'inherit', 
              cursor: 'pointer',
              fontWeight: 500,
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            See more
          </Box>
        </Typography>
      );
    }
  };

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
              {renderText(text)}
            </CardContent>
            <Box
              position="relative"
              onDoubleClick={handleDoubleClick}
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
              {renderText(text)}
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
            {renderText(text)}
          </CardContent>
        )}

        <CardActions disableSpacing>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton onClick={handleLike} sx={{ color: liked ? 'red' : 'inherit' }}>
              {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            </IconButton>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: 14, mr: 1 }}>
              {likeCount}
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton onClick={() => setShowComments(true)}>
              <ChatBubbleOutlineIcon sx={{ color: '#000' }} />
            </IconButton>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: 14, mr: 1 }}>
              {getTotalCommentCount()}
            </Typography>
          </Box>
          
          <IconButton><ShareIcon sx={{ color: '#000' }} /></IconButton>
          <IconButton 
            sx={{ marginLeft: 'auto', color: '#000' }} 
            onClick={handleSavePost}
          >
            {isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
          </IconButton>
          
          {contentType !== 'text' && (
            <IconButton onClick={handleExpandClick}>
              <OpenInFullIcon sx={{ color: '#000' }} />
            </IconButton>
          )}
        </CardActions>
      </Card>

      <Dialog
        open={showComments}
        onClose={() => setShowComments(false)}
        maxWidth={false}
        PaperProps={{
          sx: {
            borderRadius: '40px',
            width: '550px',
            height: '650px',
            backgroundColor: '#fff',
            color: '#000',
            margin: '60px auto',
            boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.12)',
            overflow: 'hidden',
            position: 'relative'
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
            height: '100%',
            bgcolor: '#fff',
            borderRadius: '16px',
            position: 'relative',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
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
            
            <Box sx={{ 
              flex: 1, 
              display: 'flex', 
              flexDirection: 'column',
              overflowY: 'auto'
            }}>
              <CommentSection comments={comments} setComments={setComments} />
            </Box>
          </Box>
        </DialogContent>
      </Dialog>

      <Dialog
        open={expandedView}
        onClose={() => setExpandedView(false)}
        maxWidth={false}
        PaperProps={{
          sx: {
            width: '90vw',
            height: '90vh',
            margin: '20px auto',
            borderRadius: '8px',
            overflow: 'hidden',
            display: 'flex',
            backgroundColor: '#000',
          },
        }}
        BackdropProps={{
          sx: {
            backdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(0,0,0,0.9)',
          },
        }}
      >
        <Box sx={{ 
          display: 'flex', 
          width: '100%', 
          height: '100%',
        }}>
          <Box sx={{ 
            flex: contentType === 'text' ? '0 0 0%' : '1 1 65%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            backgroundColor: '#000',
          }}>
            {contentType === 'image' && (
              <Box 
                component="img"
                src={mediaSrc}
                alt="post content"
                sx={{ 
                  maxWidth: '100%', 
                  maxHeight: '100%', 
                  objectFit: 'contain' 
                }}
              />
            )}
            {contentType === 'video' && (
              <Box 
                component="video"
                controls
                src={mediaSrc}
                sx={{ 
                  maxWidth: '100%', 
                  maxHeight: '100%' 
                }}
              />
            )}
          </Box>

          <Box sx={{ 
            flex: contentType === 'text' ? '1 1 100%' : '1 1 35%',  
            display: 'flex', 
            flexDirection: 'column',
            bgcolor: '#fff',
            borderLeft: contentType !== 'text' ? '1px solid #ddd' : 'none',
          }}>
            <Box sx={{ 
              p: 2, 
              borderBottom: '1px solid #eee', 
              display: 'flex', 
              alignItems: 'center' 
            }}>
              <Avatar src={user.avatar} />
              <Box sx={{ ml: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" color="#000">
                  {user.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {timeAgo(time)}
                </Typography>
              </Box>
              <IconButton 
                sx={{ ml: 'auto' }}
                onClick={() => setExpandedView(false)}
              >
                <CloseIcon />
              </IconButton>
            </Box>

            <Box sx={{ p: 2, borderBottom: '1px solid #eee' }}>
              <Typography variant="body1" color="#000">
                {text}
              </Typography>
            </Box>

            <Box sx={{ 
              display: 'flex', 
              p: 1, 
              borderBottom: '1px solid #eee' 
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <IconButton onClick={handleLike} sx={{ color: liked ? 'red' : 'inherit' }}>
                  {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </IconButton>
                <Typography variant="body2" color="text.secondary">
                  {likeCount}
                </Typography>
              </Box>
              <IconButton><ShareIcon /></IconButton>
              <IconButton 
                sx={{ marginLeft: 'auto', color: '#000' }} 
                onClick={handleSavePost}
              >
                {isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
              </IconButton>
            </Box>

            <Box sx={{ 
              flex: 1, 
              display: 'flex', 
              flexDirection: 'column',
              overflowY: 'auto',
            }}>
              <Box sx={{ flex: 1, p: 1 }}>
                <CommentSection comments={comments} setComments={setComments} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Dialog>
    </>
  );
}

export default PostCard;