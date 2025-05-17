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
  DialogContent,
  Chip,
  Tooltip
} from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import ShareIcon from '@mui/icons-material/Share';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MapIcon from '@mui/icons-material/Map';
import { css, keyframes } from '@emotion/react';
import CommentSection from './Comment';
// Import for map
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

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

// Maximum characters to show before truncating
const MAX_TEXT_LENGTH = 150;

function PostCard({ post }) {
  const { user, time, contentType, contentSrc, text, isFirstPost, likeCount: initialLikeCount = 0, location } = post;
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(initialLikeCount);
  const [showComments, setShowComments] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [expandedView, setExpandedView] = useState(false);
  const [expandedText, setExpandedText] = useState(false);
  const [showLocationMap, setShowLocationMap] = useState(false);
  // Lift comments state here to persist
  const [comments, setComments] = useState([]);

  // Check if post has media
  const hasMedia = contentType === 'image' || contentType === 'video';

  // Log post data for debugging
  useEffect(() => {
    console.log("Post with location:", post);
  }, [post]);

  // Check if text is long enough to need truncation
  const isTextLong = text.length > MAX_TEXT_LENGTH;

  // Calculate total comments (including replies)
  const getTotalCommentCount = () => {
    let total = comments.length;
    
    // Add count of all replies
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
    setExpandedText(true); // Only set to true, no toggling back
  };

  // Handle opening location map dialog
  const handleOpenLocationMap = () => {
    setShowLocationMap(true);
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
              {/* Location as text for media posts */}
              {location && renderLocationText()}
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
              {/* Location as text for media posts */}
              {location && renderLocationText()}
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
          <IconButton sx={{ marginLeft: 'auto' }}>
            <BookmarkBorderIcon sx={{ color: '#000' }} />
          </IconButton>
          
          {/* Show expand button for media posts */}
          {contentType !== 'text' && (
            <IconButton onClick={handleExpandClick}>
              <OpenInFullIcon sx={{ color: '#000' }} />
            </IconButton>
          )}
        </CardActions>
      </Card>

      {/* Comments Dialog */}
      <Dialog
        open={showComments}
        onClose={() => setShowComments(false)}
        maxWidth={false}
        PaperProps={{
          sx: {
            borderRadius: '40px',
            width: '550px',         // Fixed width
            height: '650px',        // Fixed height
            backgroundColor: '#fff',
            color: '#000',
            margin: '60px auto',    // Space from top and bottom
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

      {/* Expanded View Dialog */}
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
          {/* Left side - Image/Video */}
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

          {/* Right side - Info and Comments */}
          <Box sx={{ 
            flex: contentType === 'text' ? '1 1 100%' : '1 1 35%',  
            display: 'flex', 
            flexDirection: 'column',
            bgcolor: '#fff',
            borderLeft: contentType !== 'text' ? '1px solid #ddd' : 'none',
          }}>
            {/* Header with user info */}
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

            {/* Caption and Location */}
            <Box sx={{ p: 2, borderBottom: '1px solid #eee' }}>
              <Typography variant="body1" color="#000">
                {text}
              </Typography>
              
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

            {/* Action buttons */}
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
              <IconButton sx={{ marginLeft: 'auto' }}>
                <BookmarkBorderIcon />
              </IconButton>
            </Box>

            {/* Comments Section */}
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