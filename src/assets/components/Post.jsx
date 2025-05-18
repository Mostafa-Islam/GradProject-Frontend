/** @jsxImportSource @emotion/react */
import React, { useState, useEffect, useRef } from 'react';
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
  DialogContent,
  Chip,
  Tooltip
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import ShareIcon from '@mui/icons-material/Share';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MapIcon from '@mui/icons-material/Map';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import PublicIcon from '@mui/icons-material/Public';
import PeopleIcon from '@mui/icons-material/People';
import LockIcon from '@mui/icons-material/Lock';
import { css, keyframes } from '@emotion/react';
import CommentSection from './Comment';
import { motion, AnimatePresence } from 'framer-motion'; // Add framer-motion for animations
// Import for map
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useSavedPostContext } from '../context/SavedPostContext'; // Ensure correct path

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const fadeInOut = keyframes`
  0% { opacity: 0; transform: scale(0.6); }
  30% { opacity: 1; transform: scale(1.4); }
  100% { opacity: 0; transform: scale(1); }
`;

const MAX_TEXT_LENGTH = 150;

// Create a styled slider component
const PhotoSlider = ({ total, active, onSliderChange }) => {
  return (
    <Box 
      sx={{ 
        position: 'absolute', 
        bottom: 16, 
        left: '50%',
        transform: 'translateX(-50%)',
        width: '80%',
        maxWidth: '300px',
        height: 4,
        bgcolor: 'rgba(255,255,255,0.3)',
        borderRadius: 2,
        zIndex: 1,
        cursor: 'pointer',
        overflow: 'hidden'
      }}
      onClick={(e) => {
        // Calculate click position relative to slider width
        const rect = e.currentTarget.getBoundingClientRect();
        const clickPos = (e.clientX - rect.left) / rect.width;
        const newIndex = Math.floor(clickPos * total);
        onSliderChange(Math.min(Math.max(newIndex, 0), total - 1));
      }}
    >
      {/* Animated active section */}
      <motion.div
        initial={false}
        animate={{
          width: `${(1/total) * 100}%`,
          x: `${active * (100/total) * (total/(total-1 || 1))}%`
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{
          height: '100%',
          backgroundColor: '#fff',
          borderRadius: 4,
          position: 'absolute',
          top: 0,
          left: 0
        }}
      />
      
      {/* Segment markers */}
      {Array.from({ length: total }).map((_, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            height: '100%',
            width: 1,
            bgcolor: 'rgba(255,255,255,0.5)',
            left: `${(i / total) * 100}%`,
            display: i === 0 || i === total ? 'none' : 'block'
          }}
        />
      ))}
    </Box>
  );
};

function PostCard({ post }) {
  const { user, time, contentType, contentSrc, text, isFirstPost, likeCount: initialLikeCount = 0, location, privacy = 'public' } = post;
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [showComments, setShowComments] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [expandedView, setExpandedView] = useState(false);
  const [expandedText, setExpandedText] = useState(false);
  const [showLocationMap, setShowLocationMap] = useState(false);
  // For multiple photos navigation
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState('next');
  const carouselRef = useRef(null);
  // Lift comments state here to persist
  const [comments, setComments] = useState([]);
  // Add missing isSaved state
  const [isSaved, setIsSaved] = useState(false);

  // Check if post has media and if it's an array of multiple media items
  const hasMedia = contentType === 'image' || contentType === 'video';
  const hasMultipleMedia = hasMedia && Array.isArray(contentSrc) && contentSrc.length > 1;
  
  // Get current media source
  const getCurrentMedia = () => {
    if (!hasMedia) return null;
    
    if (Array.isArray(contentSrc)) {
      return contentSrc[currentImageIndex];
    }
    
    return contentSrc;
  };

  // Use the saved post context
  const { savedPosts, addSavedPost, removeSavedPost } = useSavedPostContext();
  
  // Ensure post has a consistent ID
  const postWithId = React.useMemo(() => ({
    ...post,
    id: post.id || `post-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
  }), [post]);
  
  useEffect(() => {
    if (savedPosts) {
      const isPostSaved = savedPosts.some(savedPost => 
        savedPost.id === postWithId.id || 
        (savedPost.contentSrc === postWithId.contentSrc && savedPost.time === postWithId.time)
      );
      setIsSaved(isPostSaved);
    }
  }, [savedPosts, postWithId.id, postWithId.contentSrc, postWithId.time]);

  // Log post data for debugging
  useEffect(() => {
    console.log("Post with location:", post);
    console.log("Media items:", contentSrc);
  }, [post]);

  // Check if text is long enough to need truncation
  const isTextLong = text.length > MAX_TEXT_LENGTH;

  // Get privacy icon based on post privacy
  const getPrivacyIcon = () => {
    switch (privacy) {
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

  const getTotalCommentCount = () => {
    let total = comments.length;
    comments.forEach(comment => {
      if (comment.replies && Array.isArray(comment.replies)) {
        total += comment.replies.length;
      }
    });
    return total;
  };

  // Helper function to navigate images
  const handleImageNavigation = (direction) => {
    if (!hasMultipleMedia) return;
    
    // Set direction first
    setSlideDirection(direction);
    
    // Then update the index after a small delay
    setTimeout(() => {
      if (direction === 'next') {
        setCurrentImageIndex(prev => 
          prev === contentSrc.length - 1 ? 0 : prev + 1
        );
      } else {
        setCurrentImageIndex(prev => 
          prev === 0 ? contentSrc.length - 1 : prev - 1
        );
      }
    }, 10);
  };

  // Helper to process media src
  const processMediaSrc = (src) => {
    if (!src) return '';
    
    try {
      return src.startsWith('/') ? require(`${src}`) : src;
    } catch {
      return src;
    }
  };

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
    setExpandedText(true); // Only set to true, no toggling back
  };

  // Handle opening location map dialog
  const handleOpenLocationMap = () => {
    setShowLocationMap(true);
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

  // Function to render text with "See more" if needed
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

  // Render location as text (for media posts)
  const renderLocationText = () => {
    if (!location) return null;
    
    return (
      <Box 
        sx={{
          display: 'flex',
          alignItems: 'center',
          mt: 1.5
        }}
      >
        <Chip
          icon={<LocationOnIcon sx={{ color: '#e57373 !important' }}/>}
          label={location.name || `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`}
          size="small"
          sx={{
            maxWidth: '100%', 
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
            onClick={handleOpenLocationMap}
            sx={{ ml: 1 }}
          >
            <MapIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    );
  };

  // Render location map
  const renderLocationMap = (size = 'small') => {
    if (!location || !location.lat || !location.lng) return null;
    
    const position = [location.lat, location.lng];
    const mapHeight = size === 'small' ? 200 : 400; // Taller map for text-only posts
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
          
          {/* Location name overlay */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              bgcolor: 'rgba(255, 255, 255, 0.8)',
              p: 1,
              zIndex: 1000, // Above map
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

   // Render the image carousel with animation
  const renderMediaCarousel = (inExpandedView = false) => {
    const currentSrc = processMediaSrc(getCurrentMedia());
    
    return (
      <Box
        position="relative"
        onDoubleClick={handleDoubleClick}
        ref={carouselRef}
        sx={{ 
          overflow: 'hidden',
          width: '100%', 
          height: inExpandedView ? 'calc(90vh - 64px)' : '450px',
          backgroundColor: inExpandedView ? '#000' : 'inherit'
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
                  objectFit: 'contain',
                  backgroundColor: inExpandedView ? '#000' : 'inherit'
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
        
        {/* Navigation buttons */}
        {hasMultipleMedia && (
          <>
            {/* Left Arrow */}
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                handleImageNavigation('prev');
              }}
              sx={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(0,0,0,0.4)',
                color: '#fff',
                '&:hover': {
                  bgcolor: 'rgba(0,0,0,0.7)',
                },
                zIndex: 2
              }}
            >
              <ChevronLeftIcon />
            </IconButton>
            
            {/* Right Arrow */}
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                handleImageNavigation('next');
              }}
              sx={{
                position: 'absolute',
                right: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                bgcolor: 'rgba(0,0,0,0.4)',
                color: '#fff',
                '&:hover': {
                  bgcolor: 'rgba(0,0,0,0.7)',
                },
                zIndex: 2
              }}
            >
              <ChevronRightIcon />
            </IconButton>
            
            {/* Improved position slider instead of just dots */}
            <PhotoSlider 
              total={contentSrc.length} 
              active={currentImageIndex} 
              onSliderChange={setCurrentImageIndex}
            />
            
            {/* Position indicator */}
            <Box
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                bgcolor: 'rgba(0,0,0,0.7)',
                color: '#fff',
                px: 1.5,
                py: 0.5,
                borderRadius: 4,
                fontSize: '0.75rem',
                fontWeight: 500,
                zIndex: 2
              }}
            >
              {currentImageIndex + 1}/{contentSrc.length}
            </Box>
          </>
        )}
        
        {showHeart && (
          <Box
            position="absolute"
            top="50%"
            left="50%"
            sx={{ transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 3 }}
            css={css`animation: ${fadeInOut} 0.8s ease-in-out;`}
          >
            <FavoriteIcon sx={{ fontSize: 80, color: 'red', opacity: 0.7 }} />
          </Box>
        )}
      </Box>
    );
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
          <Box display="flex" alignItems="center">
            {getPrivacyIcon()} {/* Display privacy icon */}
            <Typography variant="caption" color="text.secondary" ml={1}>
              {timeAgo(time)}
            </Typography>
          </Box>
        </Box>

        {/* Content for image or video post */}
        {(contentType === 'image' || contentType === 'video') && (
          <>
            <CardContent sx={{ textAlign: 'left' }}>
              {renderText(text)}
              {/* Location as text for media posts */}
              {location && renderLocationText()}
            </CardContent>
            
            {/* Media carousel with animation */}
            {renderMediaCarousel()}
          </>
        )}

        {/* Content for text-only post */}
        {contentType === 'text' && (
          <CardContent sx={{ textAlign: 'left' }}>
            {renderText(text)}
            {/* For text-only posts, show map directly if location exists */}
            {location && renderLocationMap('small')}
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
          
          {/* Only show expand button for image or video posts */}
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

      {/* Location Map Dialog */}
      <Dialog
        open={showLocationMap}
        onClose={() => setShowLocationMap(false)}
        maxWidth="md"
        PaperProps={{
          sx: {
            borderRadius: '16px',
            width: '90vw',
            maxWidth: '600px',
            height: 'auto',
            maxHeight: '80vh',
            backgroundColor: '#fff',
            color: '#000',
            margin: '60px auto',
            boxShadow: '0px 8px 30px rgba(0, 0, 0, 0.12)',
            overflow: 'hidden',
          },
        }}
        BackdropProps={{
          sx: {
            backdropFilter: 'blur(8px)',
            backgroundColor: 'rgba(200,200,200,0.25)',
          },
        }}
      >
        <Box sx={{ position: 'relative', height: '500px' }}>
          <IconButton
            onClick={() => setShowLocationMap(false)}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              zIndex: 2000,
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
              }
            }}
          >
            <CloseIcon />
          </IconButton>
          
          {/* Full interactive map */}
          {location && (
            <Box sx={{ height: '100%', width: '100%' }}>
              <MapContainer
                center={[location.lat, location.lng]}
                zoom={14}
                style={{ height: '100%', width: '100%' }}
                zoomControl={true}
                attributionControl={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[location.lat, location.lng]} />
              </MapContainer>
              
              {/* Location title at the bottom */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  bgcolor: 'rgba(255, 255, 255, 0.9)',
                  p: 2,
                  zIndex: 1000,
                  display: 'flex',
                  alignItems: 'center',
                  borderTop: '1px solid rgba(0,0,0,0.1)'
                }}
              >
                <LocationOnIcon sx={{ color: '#e57373', mr: 2, fontSize: '1.25rem' }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                  {location.name || `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`}
                </Typography>
              </Box>
            </Box>
          )}
        </Box>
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
          {/* Left side - Image/Video Carousel with animation */}
          <Box sx={{ 
            flex: contentType === 'text' ? '0 0 0%' : '1 1 65%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            backgroundColor: '#000',
            position: 'relative'
          }}>
            {/* Use same carousel rendering function with expanded view flag */}
            {contentType !== 'text' && renderMediaCarousel(true)}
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
              <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center' }}>
                {getPrivacyIcon()} {/* Display privacy icon in expanded view */}
                <IconButton 
                  sx={{ ml: 1 }}
                  onClick={() => setExpandedView(false)}
                >
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>

            {/* Caption - always show full text in expanded view */}
            <Box sx={{ p: 2, borderBottom: '1px solid #eee' }}>
              <Typography variant="body1" color="#000">
                {text}
              </Typography>
              
              {/* Media info for multiple photos */}
              {hasMultipleMedia && (
                <Box sx={{ mt: 1, display: 'flex', alignItems: 'center' }}>
                  <Typography variant="caption" color="text.secondary" fontWeight="medium">
                    {currentImageIndex + 1} of {contentSrc.length} photos
                  </Typography>
                </Box>
              )}
              
              {/* Location display in expanded view */}
              {location && (
                <Box sx={{ mt: 2 }}>
                  {hasMedia ? (
                    // For media posts, show text with map button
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
                          onClick={handleOpenLocationMap}
                          sx={{ ml: 1 }}
                        >
                          <MapIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                                   ) : (
                    // For text-only posts, show the map directly
                    renderLocationMap('large')
                  )}
                </Box>
              )}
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