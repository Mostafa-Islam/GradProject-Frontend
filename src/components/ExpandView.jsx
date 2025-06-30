/** @jsxImportSource @emotion/react */
import React, { useState, useRef } from 'react';
import {
  Avatar,
  Box,
  Dialog,
  Typography,
  IconButton,
  ListItemAvatar,
  TextField,
  CircularProgress,
  Popover,
  Chip,
  Tooltip,
  CardMedia,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MapIcon from '@mui/icons-material/Map';
import PublicIcon from '@mui/icons-material/Public';
import PeopleIcon from '@mui/icons-material/People';
import LockIcon from '@mui/icons-material/Lock';
import SendIcon from '@mui/icons-material/Send';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import LinkIcon from '@mui/icons-material/Link';
import { motion, AnimatePresence } from 'framer-motion';
import EmojiPicker from 'emoji-picker-react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';

const ExpandView = ({
  open,
  onClose,
  post,
  isDarkMode,
  liked,
  likeCount,
  isSaved,
  currentImageIndex,
  slideDirection,
  hasMultipleMedia,
  hasMedia,
  onLike,
  onSave,
  processMediaSrc,
  timeAgo,
  onCommentCountChange,
  onLocationMap,
}) => {
  const { user, time, contentType, contentSrc, text, privacy, location } = post;
  
  // Share functionality states
  const [shareMenuAnchor, setShareMenuAnchor] = useState(null);
  const [shareSnackbar, setShareSnackbar] = useState(false);
  const [shareMessage, setShareMessage] = useState('');

  // Comment states for expanded view
  const [expandedComment, setExpandedComment] = useState('');
  const [expandedCommentEmojiAnchor, setExpandedCommentEmojiAnchor] = useState(null);
  const expandedCommentRef = useRef(null);
  const [comments, setComments] = useState([]);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  const getCurrentMedia = () => {
    if (!hasMedia) return null;
    if (Array.isArray(contentSrc)) {
      return contentSrc[currentImageIndex];
    }
    return contentSrc;
  };

  const getPrivacyIcon = (privacyLevel = privacy) => {
    switch (privacyLevel) {
      case 'public':
        return <PublicIcon fontSize="small" sx={{ color: 'text.secondary' }} />;
      case 'friends':
        return <PeopleIcon fontSize="small" sx={{ color: 'text.secondary' }} />;
      case 'only_me':
        return <LockIcon fontSize="small" sx={{ color: 'text.secondary' }} />;
      default:
        return <PublicIcon fontSize="small" sx={{ color: 'text.secondary' }} />;
    }
  };

  // Share functionality
  const handleShareClick = (event) => {
    setShareMenuAnchor(event.currentTarget);
  };

  const handleShareClose = () => {
    setShareMenuAnchor(null);
  };

  const handleCopyLink = async () => {
    try {
      const postUrl = `${window.location.origin}/post/${post.id}`;
      await navigator.clipboard.writeText(postUrl);
      setShareMessage('Link copied to clipboard!');
      setShareSnackbar(true);
    } catch (error) {
      setShareMessage('Failed to copy link');
      setShareSnackbar(true);
    }
    handleShareClose();
  };

  const handleShareTo = (platform) => {
    const postUrl = `${window.location.origin}/post/${post.id}`;
    const shareText = `Check out this post by ${user.name}: ${text.substring(0, 100)}${text.length > 100 ? '...' : ''}`;

    let shareUrl = '';

    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(postUrl)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`;
        break;
      case 'whatsapp':
        shareUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + postUrl)}`;
        break;
      default:
        return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
    handleShareClose();
  };

  const handleExpandedCommentSubmit = () => {
    if (expandedComment.trim() && !isSubmittingComment) {
      setIsSubmittingComment(true);

      const newComment = {
        id: Date.now(),
        text: expandedComment,
        user: {
          name: 'You',
          avatar: '/default-avatar.png'
        },
        time: new Date(),
        likes: 0
      };
      
      setTimeout(() => {
        setComments(prev => [newComment, ...prev]);
        setExpandedComment('');
        onCommentCountChange(prev => prev + 1);
        setIsSubmittingComment(false);
      }, 500);
    }
  };

  const handleExpandedCommentEmojiClick = (event) => {
    setExpandedCommentEmojiAnchor(event.currentTarget);
  };

  const handleExpandedCommentEmojiClose = () => {
    setExpandedCommentEmojiAnchor(null);
  };

  const onExpandedCommentEmojiClick = (emojiObject) => {
    const emoji = emojiObject.emoji;
    const textField = expandedCommentRef.current;

    if (textField) {
      const start = textField.selectionStart || expandedComment.length;
      const end = textField.selectionEnd || expandedComment.length;
      const newText = expandedComment.substring(0, start) + emoji + expandedComment.substring(end);
      setExpandedComment(newText);
      
      setTimeout(() => {
        textField.selectionStart = textField.selectionEnd = start + emoji.length;
        textField.focus();
      }, 0);
    } else {
      setExpandedComment(prevText => prevText + emoji);
    }
  };

  const renderLocationMap = (size = 'large') => {
    if (!location || !location.lat || !location.lng) return null;

    const position = [location.lat, location.lng];
    const mapHeight = size === 'small' ? 200 : 400;
    const zoom = size === 'small' ? 13 : 14;

    return (
      <Box 
        sx={{ 
          mt: 2, 
          borderRadius: '8px', 
          overflow: 'hidden',
          border: '1px solid #ddd',
          height: mapHeight,
        }}
      >
        <Box sx={{ position: 'relative', height: '100%', width: '100%' }}>
          <MapContainer
            center={position}
            zoom={zoom}
            style={{ height: '100%', width: '100%' }}
            zoomControl={size !== 'small'}
            attributionControl={true}
            dragging={size !== 'small'}
            scrollWheelZoom={size !== 'small'}
            doubleClickZoom={size !== 'small'}
            touchZoom={size !== 'small'}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position} />
          </MapContainer>
          
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              bgcolor: 'rgba(255, 255, 255, 0.8)',
              p: 1,
              zIndex: 1000,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <LocationOnIcon sx={{ color: '#e57373', mr: 1, fontSize: '1rem' }} />
            <Typography variant="caption" sx={{ fontSize: '0.75rem', fontWeight: 500 }}>
              {location.name || `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`}
            </Typography>
          </Box>
        </Box>
      </Box>
    );
  };

  const renderMediaCarousel = () => {
    const currentSrc = processMediaSrc(getCurrentMedia());

    return (
      <Box
        position="relative"
        sx={{ 
          overflow: 'hidden',
          width: '100%', 
          height: 'calc(90vh - 64px)',
          backgroundColor: '#000',
        }}
      >
        {contentType === 'image' ? (
          <AnimatePresence mode="wait" custom={slideDirection}>
            <motion.div
              key={currentImageIndex}
              custom={slideDirection}
              initial={(direction) => {
                return {
                  x: direction === 'next' ? '100%' : '-100%',
                  opacity: 0
                };
              }}
              animate={{ 
                x: 0,
                opacity: 1
              }}
              exit={(direction) => {
                return {
                  x: direction === 'next' ? '-100%' : '100%',
                  opacity: 0
                };
              }}
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              style={{
                width: '100%',
                height: '100%', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Box
                component="img"
                src={currentSrc}
                alt={`post content ${currentImageIndex + 1}`}
                sx={{ 
                  width: '100%', 
                  height: '100%',
                  objectFit: 'cover',
                  backgroundColor: '#000'
                }}
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <CardMedia
            component="video"
            controls
            src={currentSrc}
            alt="post video"
            sx={{ 
              width: '100%',
              height: '100%',
              objectFit: 'contain'
            }}
          />
        )}
      </Box>
    );
  };

  const renderExpandedComments = () => {
    return (
      <Box sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
      }}>
        <Box sx={{ flex: 1, p: 2, overflowY: 'auto' }}>
          {comments.length === 0 ? (
            <Typography
              variant="body2"
              color={isDarkMode ? 'rgba(255, 255, 255, 0.7)' : '#65676b'}
              sx={{ textAlign: 'center', p: 2 }}
            >
              No comments yet. Be the first to comment!
            </Typography>
          ) : (
            <Box sx={{ space: 2 }}>
                            {comments.map((comment) => (
                <Box key={comment.id} sx={{ mb: 2, display: 'flex', alignItems: 'flex-start' }}>
                  <Avatar
                    src={comment.user.avatar}
                    alt={comment.user.name}
                    sx={{ width: 32, height: 32, mr: 1 }}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{
                      bgcolor: isDarkMode ? '#3a3b3c' : '#f0f2f5',
                      borderRadius: '16px',
                      p: 1.5,
                      maxWidth: 'fit-content'
                    }}>
                      <Typography variant="subtitle2" fontWeight="bold" color={isDarkMode ? '#fff' : '#1c1e21'}>
                        {comment.user.name}
                      </Typography>
                      <Typography variant="body2" color={isDarkMode ? '#fff' : '#1c1e21'}>
                        {comment.text}
                      </Typography>
                    </Box>
                    <Typography variant="caption" color={isDarkMode ? 'rgba(255, 255, 255, 0.7)' : '#65676b'} sx={{ ml: 1, mt: 0.5 }}>
                      {timeAgo(comment.time)}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {/* Comment Input */}
        <Box sx={{ 
          p: 2, 
          borderTop: `1px solid ${isDarkMode ? '#333' : '#ddd'}`,
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}>
          <Avatar
            src="/default-avatar.png"
            alt="You"
            sx={{ width: 32, height: 32 }}
          />
          <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
            <TextField
              ref={expandedCommentRef}
              fullWidth
              multiline
              maxRows={3}
              placeholder="Write a comment..."
              value={expandedComment}
              onChange={(e) => setExpandedComment(e.target.value)}
              disabled={isSubmittingComment}
              variant="outlined"
              size="small"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '20px',
                  bgcolor: isDarkMode ? '#3a3b3c' : '#f0f2f5',
                  '& fieldset': {
                    border: 'none',
                  },
                  '&:hover fieldset': {
                    border: 'none',
                  },
                  '&.Mui-focused fieldset': {
                    border: 'none',
                  },
                },
                '& .MuiInputBase-input': {
                  color: isDarkMode ? '#fff' : '#1c1e21',
                  fontSize: '0.875rem',
                }
              }}
            />
            <IconButton
              size="small"
              onClick={handleExpandedCommentEmojiClick}
              disabled={isSubmittingComment}
              sx={{ color: isDarkMode ? 'rgba(255, 255, 255, 0.7)' : '#65676b' }}
            >
              <EmojiEmotionsIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              onClick={handleExpandedCommentSubmit}
              disabled={!expandedComment.trim() || isSubmittingComment}
              sx={{ 
                color: expandedComment.trim() ? '#1877f2' : (isDarkMode ? 'rgba(255, 255, 255, 0.3)' : '#bcc0c4'),
                '&:hover': {
                  bgcolor: expandedComment.trim() ? 'rgba(24, 119, 242, 0.1)' : 'transparent'
                }
              }}
            >
              {isSubmittingComment ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <SendIcon fontSize="small" />
              )}
            </IconButton>
          </Box>
        </Box>

        {/* Emoji Picker for Comments */}
        <Popover
          open={Boolean(expandedCommentEmojiAnchor)}
          anchorEl={expandedCommentEmojiAnchor}
          onClose={handleExpandedCommentEmojiClose}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'center',
          }}
          transformOrigin={{
            vertical: 'bottom',
            horizontal: 'center',
          }}
        >
          <EmojiPicker 
            onEmojiClick={onExpandedCommentEmojiClick} 
            searchDisabled={false}
            skinTonesDisabled={true}
            width={300}
            height={350}
          />
        </Popover>
      </Box>
    );
  };

  return (
    <>
      {/* Expanded View Dialog */}
      <Dialog 
        open={open} 
        onClose={onClose} 
        maxWidth={false} 
        PaperProps={{ 
          sx: { 
            width: '90vw', 
            height: '90vh', 
            margin: '20px auto', 
            borderRadius: '8px', 
            overflow: 'hidden', 
            display: 'flex', 
            backgroundColor: isDarkMode ? '#000' : '#fff', 
          }, 
        }} 
        BackdropProps={{ 
          sx: { 
            backdropFilter: 'blur(8px)', 
            backgroundColor: 'rgba(0,0,0,0.9)', 
          }, 
        }} 
      >
        <Box sx={{ display: 'flex', width: '100%', height: '100%' }}>
          <Box sx={{ 
            flex: contentType === 'text' ? '0 0 0%' : '1 1 65%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            backgroundColor: '#000', 
            position: 'relative' 
          }}>
            {contentType !== 'text' && renderMediaCarousel()}
          </Box>

          <Box sx={{ 
            flex: contentType === 'text' ? '1 1 100%' : '1 1 35%',  
            display: 'flex', 
            flexDirection: 'column',
            bgcolor: isDarkMode ? '#242526' : '#fff',
            borderLeft: contentType !== 'text' ? `1px solid ${isDarkMode ? '#333' : '#ddd'}` : 'none',
          }}>
            <Box sx={{ 
              p: 2, 
              borderBottom: `1px solid ${isDarkMode ? '#333' : '#ddd'}`, 
              display: 'flex', 
              alignItems: 'center' 
            }}>
              <ListItemAvatar>
                <Avatar
                  src={user.avatar}
                  alt={user.name}
                  sx={{ width: 40, height: 40 }}
                />
              </ListItemAvatar>
              <Box sx={{ ml: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" color={isDarkMode ? '#fff' : '#1c1e21'}>
                  {user.name}
                </Typography>
                <Typography variant="caption" color={isDarkMode ? 'rgba(255, 255, 255, 0.7)' : '#65676b'}>
                  {timeAgo(time)}
                </Typography>
              </Box>
              <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}>
                {getPrivacyIcon(privacy)}
                <IconButton 
                  sx={{ ml: 1, color: isDarkMode ? '#fff' : '#65676b' }}
                  onClick={onClose}
                >
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>

            <Box sx={{ p: 2, borderBottom: `1px solid ${isDarkMode ? '#333' : '#ddd'}` }}>
              <Typography variant="body1" color={isDarkMode ? '#fff' : '#1c1e21'}>
                {text}
              </Typography>
              
              {hasMultipleMedia && (
                <Box sx={{ mt: 1, display: 'flex', alignItems: 'center' }}>
                  <Typography variant="caption" color={isDarkMode ? 'rgba(255, 255, 255, 0.7)' : '#65676b'} fontWeight="medium">
                    {currentImageIndex + 1} of {contentSrc.length} photos
                  </Typography>
                </Box>
              )}
              
              {location && (
                <Box sx={{ mt: 2 }}>
                  {hasMedia ? (
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Chip
                        icon={<LocationOnIcon sx={{ color: '#e57373 !important' }}/>}
                        label={location.name || `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`}
                        size="small"
                        sx={{
                          maxWidth: '90%', 
                          height: 'auto', 
                          py: 0.5, 
                          borderRadius: '4px',
                          '& .MuiChip-label': { 
                            whiteSpace: 'normal',
                            display: 'block',
                            fontSize: '0.75rem',
                          }
                        }}
                      />
                      <Tooltip title="View on map">
                        <IconButton 
                          size="small" 
                          color="primary"
                          onClick={onLocationMap}
                          sx={{ ml: 1 }}
                        >
                          <MapIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  ) : (
                    renderLocationMap('large')
                  )}
                </Box>
              )}
            </Box>

            <Box sx={{ 
              display: 'flex', 
              p: 1, 
              borderBottom: `1px solid ${isDarkMode ? '#333' : '#ddd'}` 
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <IconButton onClick={onLike} sx={{ color: liked ? '#e41e3f' : (isDarkMode ? 'rgba(255, 255, 255, 0.7)' : '#65676b') }}>
                  {liked ? <FavoriteIcon sx={{ color: '#e41e3f' }} /> : <FavoriteBorderIcon />}
                </IconButton>
                <Typography variant="body2" color={isDarkMode ? 'rgba(255, 255, 255, 0.7)' : '#65676b'}>
                  {likeCount}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <IconButton onClick={handleShareClick} sx={{ color: isDarkMode ? 'rgba(255, 255, 255, 0.7)' : '#65676b' }}>
                  <ShareIcon />
                </IconButton>
              </Box>
              <IconButton 
                sx={{ marginLeft: 'auto', color: isDarkMode ? 'rgba(255, 255, 255, 0.7)' : '#65676b' }} 
                onClick={onSave}
              >
                {isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
              </IconButton>
            </Box>

            {/* Comments Section in Expanded View */}
            {renderExpandedComments()}
          </Box>
        </Box>
      </Dialog>

      {/* Share Menu */}
      <Menu
        anchorEl={shareMenuAnchor}
        open={Boolean(shareMenuAnchor)}
        onClose={handleShareClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
      >
        <MenuItem onClick={handleCopyLink}>
          <ListItemIcon>
            <LinkIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Copy Link</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleShareTo('twitter')}>
          <ListItemText>Share to Twitter</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleShareTo('facebook')}>
          <ListItemText>Share to Facebook</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleShareTo('whatsapp')}>
          <ListItemText>Share to WhatsApp</ListItemText>
        </MenuItem>
      </Menu>

      {/* Share Snackbar */}
      <Snackbar
        open={shareSnackbar}
        autoHideDuration={3000}
        onClose={() => setShareSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert 
          onClose={() => setShareSnackbar(false)} 
          severity="success" 
          sx={{ width: '100%' }}
        >
          {shareMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ExpandView;