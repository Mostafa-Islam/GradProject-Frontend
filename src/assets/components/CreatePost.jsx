/** @jsxImportSource @emotion/react */
import React, { useState, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  TextField,
  Avatar,
  Button,
  IconButton,
  Tooltip,
  CircularProgress,
  Popover,
  Paper,
  InputBase,
  Divider,
  Chip,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageIcon from '@mui/icons-material/Image';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PublicIcon from '@mui/icons-material/Public';
import PeopleIcon from '@mui/icons-material/People';
import LockIcon from '@mui/icons-material/Lock';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SearchIcon from '@mui/icons-material/Search';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import userAvatar from '../hazem.jpg';
import EmojiPicker from 'emoji-picker-react';
// Import for map
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Default center coordinates (Egypt)
const defaultCenter = [30.0444, 31.2357];

// Map view controller component
function MapController({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

// Map click handler component
function LocationMarker({ onLocationSelect, position, setPosition }) {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;
      setPosition([lat, lng]);
      
      try {
        // Reverse geocoding using OpenStreetMap's Nominatim
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
          { headers: { 'Accept-Language': 'en' } }
        );
        const data = await response.json();
        
        if (data && data.display_name) {
          onLocationSelect({
            lat,
            lng,
            name: data.display_name,
            placeId: data.place_id
          });
        } else {
          // Fallback if geocoding fails
          onLocationSelect({
            lat,
            lng,
            name: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
          });
        }
      } catch (error) {
        console.error("Error during reverse geocoding:", error);
        onLocationSelect({
          lat,
          lng,
          name: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
        });
      }
    },
  });

  return position ? <Marker position={position} /> : null;
}

const CreatePost = ({ open, onClose, onPostCreated }) => {
  const [postText, setPostText] = useState('');
  const [selectedMedia, setSelectedMedia] = useState([]);
  const [mediaPreview, setMediaPreview] = useState([]);
  const [isPosting, setIsPosting] = useState(false);
  const [emojiAnchorEl, setEmojiAnchorEl] = useState(null);
  const [locationAnchorEl, setLocationAnchorEl] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const [mapZoom, setMapZoom] = useState(13);
  const [markerPosition, setMarkerPosition] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMapLoading, setIsMapLoading] = useState(false);
  
  // Privacy settings
  const [privacyLevel, setPrivacyLevel] = useState('public');
  const [privacyMenuAnchor, setPrivacyMenuAnchor] = useState(null);
  
  const fileInputRef = useRef(null);
  const textFieldRef = useRef(null);
  
  // Handle media file selection
  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    if (!files.length) return;
    
    // Add new files to existing selection
    setSelectedMedia(prevMedia => [...prevMedia, ...files]);
    
    // Create preview URLs for all new files
    files.forEach(file => {
      const fileReader = new FileReader();
      fileReader.onload = () => {
        setMediaPreview(prevPreviews => [...prevPreviews, fileReader.result]);
      };
      fileReader.readAsDataURL(file);
    });
  };

  // Handle submitting the post
  const handleSubmitPost = () => {
    if (!postText.trim() && selectedMedia.length === 0) return;
    
    setIsPosting(true);
    
    // Create new post object with multiple media and privacy
    const newPost = {
      user: {
        name: 'Mohamed Hazem',
        avatar: userAvatar
      },
      time: new Date(),
      contentType: selectedMedia.length > 0 ? 'image' : 'text',
      contentSrc: mediaPreview, // Array of media
      mediaCount: mediaPreview.length,
      text: postText,
      isFirstPost: true,
      likeCount: 0,
      location: selectedLocation,
      privacy: privacyLevel // Include privacy level
    };
    
    console.log('Creating new post:', newPost);
    
    // Simulate network delay
    setTimeout(() => {
      onPostCreated(newPost);
      resetForm();
      onClose();
      setIsPosting(false);
    }, 1000);
  };

  // Reset the form state
  const resetForm = () => {
    setPostText('');
    setSelectedMedia([]);
    setMediaPreview([]);
    setEmojiAnchorEl(null);
    setSelectedLocation(null);
    setMarkerPosition(null);
    setPrivacyLevel('public'); // Reset privacy to public
  };

  // Trigger file input click for image selection
  const handleImageButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.accept = 'image/*';
      fileInputRef.current.multiple = true; // Enable multiple selection
      fileInputRef.current.click();
    }
  };

  // Remove a specific media item by index
  const handleRemoveMedia = (index) => {
    setSelectedMedia(prevMedia => 
      prevMedia.filter((_, i) => i !== index)
    );
    setMediaPreview(prevPreviews => 
      prevPreviews.filter((_, i) => i !== index)
    );
  };

  // Remove all selected media
  const handleRemoveAllMedia = () => {
    setSelectedMedia([]);
    setMediaPreview([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Handle emoji picker open/close
  const handleEmojiClick = (event) => {
    setEmojiAnchorEl(event.currentTarget);
  };

  const handleEmojiClose = () => {
    setEmojiAnchorEl(null);
  };

  // Handle location picker open/close
  const handleLocationClick = (event) => {
    setLocationAnchorEl(event.currentTarget);
  };

  const handleLocationClose = () => {
    setLocationAnchorEl(null);
  };

  // Handle privacy button click
  const handlePrivacyClick = (event) => {
    setPrivacyMenuAnchor(event.currentTarget);
  };
  
  // Handle privacy level selection
  const handlePrivacySelect = (level) => {
    setPrivacyLevel(level);
    setPrivacyMenuAnchor(null);
  };
  
  // Get privacy icon based on selected level
  const getPrivacyIcon = () => {
    switch (privacyLevel) {
      case 'public':
        return <PublicIcon fontSize="small" />;
      case 'friends':
        return <PeopleIcon fontSize="small" />;
      case 'only_me':
        return <LockIcon fontSize="small" />;
      default:
        return <PublicIcon fontSize="small" />;
    }
  };
  
  // Get privacy text based on selected level
  const getPrivacyText = () => {
    switch (privacyLevel) {
      case 'public':
        return 'Public';
      case 'friends':
        return 'Friends';
      case 'only_me':
        return 'Only me';
      default:
        return 'Public';
    }
  };

  // Handle location selection from map
  const handleLocationSelect = (location) => {
    setSelectedLocation(location);
  };

  // Handle location search
  const handleLocationSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsMapLoading(true);
    try {
      // Forward geocoding using Nominatim
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=1`,
        { headers: { 'Accept-Language': 'en' } }
      );
      const data = await response.json();
      
      if (data && data.length > 0) {
        const location = data[0];
        const lat = parseFloat(location.lat);
        const lng = parseFloat(location.lon);
        
        setMapCenter([lat, lng]);
        setMapZoom(15);
        setMarkerPosition([lat, lng]);
        
        setSelectedLocation({
          lat,
          lng,
          name: location.display_name,
          placeId: location.place_id
        });
      }
    } catch (error) {
      console.error("Error during geocoding search:", error);
    } finally {
      setIsMapLoading(false);
    }
  };

  // Handle current location
  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      setIsMapLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          
          setMapCenter([lat, lng]);
          setMapZoom(15);
          setMarkerPosition([lat, lng]);
          
          try {
            // Reverse geocode to get current location name
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`,
              { headers: { 'Accept-Language': 'en' } }
            );
            const data = await response.json();
            
            if (data && data.display_name) {
              setSelectedLocation({
                lat,
                lng,
                name: data.display_name,
                placeId: data.place_id
              });
            } else {
              setSelectedLocation({
                lat,
                lng,
                name: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
              });
            }
          } catch (error) {
            console.error("Error during reverse geocoding:", error);
            setSelectedLocation({
              lat,
              lng,
              name: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
            });
          } finally {
            setIsMapLoading(false);
          }
        },
        (error) => {
          console.error("Error getting current location: ", error);
          setIsMapLoading(false);
        }
      );
    }
  };

  // Handle remove selected location
  const handleRemoveLocation = () => {
    setSelectedLocation(null);
    setMarkerPosition(null);
  };

  // Handle emoji selection
  const onEmojiClick = (emojiObject) => {
    // Insert emoji at current cursor position or at end
    const emoji = emojiObject.emoji;
    const textField = textFieldRef.current;
    
    if (textField) {
      const start = textField.selectionStart || postText.length;
      const end = textField.selectionEnd || postText.length;
      const newText = postText.substring(0, start) + emoji + postText.substring(end);
      setPostText(newText);
      
      // Set cursor position after the inserted emoji
      setTimeout(() => {
        textField.selectionStart = textField.selectionEnd = start + emoji.length;
        textField.focus();
      }, 0);
    } else {
      // Fallback if direct insertion isn't possible
      setPostText(prevText => prevText + emoji);
    }
  };

  const isEmojiPickerOpen = Boolean(emojiAnchorEl);
  const isLocationPickerOpen = Boolean(locationAnchorEl);
  const isPrivacyMenuOpen = Boolean(privacyMenuAnchor);

  return (
    <Dialog
      open={open}
      onClose={isPosting ? null : onClose}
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
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        p: 3,
        borderBottom: '1px solid #eee',
      }}>
        <Typography variant="h6" fontWeight="bold" sx={{ mx: 'auto' }}>
          Create post
        </Typography>
        <IconButton
          onClick={onClose}
          disabled={isPosting}
          edge="end"
          sx={{
            position: 'absolute',
            right: 16,
            top: 16,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* User info */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Avatar src={userAvatar} sx={{ width: 48, height: 48, mr: 2 }} />
          <Box>
            <Typography variant="subtitle1" fontWeight="bold">
              Mohamed Hazem
            </Typography>
            <Button
              size="small"
              startIcon={getPrivacyIcon()}
              endIcon={<KeyboardArrowDownIcon fontSize="small" />}
              onClick={handlePrivacyClick}
              sx={{
                textTransform: 'none',
                fontWeight: 'medium',
                backgroundColor: '#f0f2f5',
                fontSize: '12px',
                color: '#000',
                borderRadius: '4px',
                py: 0.5,
                '&:hover': {
                  backgroundColor: '#e4e6eb',
                }
              }}
            >
              {getPrivacyText()}
            </Button>
            
            {/* Privacy menu */}
            <Menu
              anchorEl={privacyMenuAnchor}
              open={isPrivacyMenuOpen}
              onClose={() => setPrivacyMenuAnchor(null)}
              PaperProps={{
                sx: { width: 200, maxWidth: '100%', borderRadius: '8px' }
              }}
            >
              <MenuItem 
                selected={privacyLevel === 'public'} 
                onClick={() => handlePrivacySelect('public')}
              >
                <ListItemIcon>
                  <PublicIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Public</ListItemText>
              </MenuItem>
              <MenuItem 
                selected={privacyLevel === 'friends'} 
                onClick={() => handlePrivacySelect('friends')}
              >
                <ListItemIcon>
                  <PeopleIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Friends</ListItemText>
              </MenuItem>
              <MenuItem 
                selected={privacyLevel === 'only_me'} 
                onClick={() => handlePrivacySelect('only_me')}
              >
                <ListItemIcon>
                  <LockIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>Only me</ListItemText>
              </MenuItem>
            </Menu>
          </Box>
        </Box>

        {/* Post text input */}
        <Box sx={{ flex: 1, overflowY: 'auto', mb: 3 }}>
          <TextField
            multiline
            fullWidth
            placeholder="What's on your mind?"
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            minRows={4}
            maxRows={12}
            variant="standard"
            inputRef={textFieldRef}
            InputProps={{
              disableUnderline: true,
              sx: {
                fontSize: '1.25rem',
                '&::placeholder': {
                  color: '#65676b',
                },
              },
            }}
            disabled={isPosting}
            sx={{ mb: 2 }}
          />

          {/* Multiple Media preview */}
          {mediaPreview.length > 0 && (
            <Box sx={{ mb: 2 }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 1
              }}>
                <Typography variant="subtitle2" color="text.secondary">
                  {mediaPreview.length} {mediaPreview.length === 1 ? 'photo' : 'photos'} selected
                </Typography>
                <Button 
                  size="small" 
                  onClick={handleRemoveAllMedia}
                  disabled={isPosting}
                  sx={{ textTransform: 'none' }}
                >
                  Remove all
                </Button>
              </Box>
              
              <Box sx={{ 
                display: 'grid',
                gridTemplateColumns: mediaPreview.length === 1 ? '1fr' : 
                                     mediaPreview.length === 2 ? '1fr 1fr' : 
                                     'repeat(3, 1fr)',
                gap: 1,
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #eee'
              }}>
                {mediaPreview.map((preview, index) => (
                  <Box 
                    key={index}
                    sx={{
                      position: 'relative',
                      aspectRatio: '1/1',
                      bgcolor: '#f0f2f5'
                    }}
                  >
                    <Box
                      component="img"
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                    <IconButton
                      onClick={() => handleRemoveMedia(index)}
                      disabled={isPosting}
                      sx={{
                        position: 'absolute',
                        top: 4,
                        right: 4,
                        bgcolor: 'rgba(0,0,0,0.7)',
                        color: '#fff',
                        padding: '4px',
                        '&:hover': {
                          bgcolor: 'rgba(0,0,0,0.8)',
                        }
                      }}
                      size="small"
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          {/* Location display */}
          {selectedLocation && (
            <Box 
              sx={{ 
                display: 'flex',
                alignItems: 'center',
                mb: 2,
                p: 1.5,
                borderRadius: '8px',
                bgcolor: '#f0f2f5'
              }}
            >
              <LocationOnIcon color="error" sx={{ mr: 1 }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" fontWeight="medium">
                  {selectedLocation.name}
                </Typography>
              </Box>
              <IconButton 
                size="small" 
                onClick={handleRemoveLocation}
                disabled={isPosting}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          )}
        </Box>

        {/* Action buttons */}
        <Box sx={{ mt: 'auto' }}>
          <Box 
            sx={{
              border: '1px solid #ddd',
              borderRadius: '16px',
              p: 1.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 3
            }}
          >
            <Typography variant="body2" fontWeight="medium">
              Add to your post
            </Typography>
            <Box sx={{ display: 'flex' }}>
              <Tooltip title="Photo">
                <IconButton 
                  color="success" 
                  onClick={handleImageButtonClick}
                  disabled={isPosting}
                >
                  <ImageIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Tag people">
                <IconButton color="primary" disabled={isPosting}>
                  <PersonAddIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Emoji">
                <IconButton 
                  color="warning" 
                  onClick={handleEmojiClick}
                  disabled={isPosting}
                >
                  <EmojiEmotionsIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Location">
                <IconButton 
                  color="error" 
                  onClick={handleLocationClick}
                  disabled={isPosting}
                >
                  <LocationOnIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {/* Emoji Picker Popover */}
          <Popover
            open={isEmojiPickerOpen}
            anchorEl={emojiAnchorEl}
            onClose={handleEmojiClose}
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
              onEmojiClick={onEmojiClick} 
              searchDisabled={false}
              skinTonesDisabled={true}
              width={320}
              height={400}
            />
          </Popover>

          {/* Location Picker Popover */}
          <Popover
            open={isLocationPickerOpen}
            anchorEl={locationAnchorEl}
            onClose={handleLocationClose}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'center',
            }}
            transformOrigin={{
              vertical: 'bottom',
              horizontal: 'center',
            }}
            PaperProps={{
              sx: { width: '400px', p: 2, borderRadius: '8px' }
            }}
          >
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
              Select Location
            </Typography>
            
            {/* Location search */}
            <Paper
              component="form"
              sx={{ display: 'flex', alignItems: 'center', mb: 2, p: '2px 4px' }}
              onSubmit={(e) => {
                e.preventDefault();
                handleLocationSearch();
              }}
            >
              <InputBase
                sx={{ ml: 1, flex: 1 }}
                placeholder="Search for a location"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <IconButton type="submit" sx={{ p: '10px' }} aria-label="search">
                <SearchIcon />
              </IconButton>
              <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
              <Tooltip title="Use current location">
                <IconButton 
                  onClick={handleCurrentLocation} 
                  color="primary" 
                  sx={{ p: '10px' }}
                >
                  <MyLocationIcon />
                </IconButton>
              </Tooltip>
            </Paper>
            
            {/* Map */}
            <Box sx={{ height: '300px', borderRadius: '8px', overflow: 'hidden', mb: 2, border: '1px solid #ddd' }}>
              {isMapLoading ? (
                <Box sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CircularProgress />
                </Box>
              ) : (
                <MapContainer
                  center={mapCenter}
                  zoom={mapZoom}
                  style={{ height: '100%', width: '100%' }}
                  zoomControl={true}
                  attributionControl={true}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  
                  <LocationMarker 
                    onLocationSelect={handleLocationSelect} 
                    position={markerPosition}
                    setPosition={setMarkerPosition}
                  />
                  
                  <MapController center={mapCenter} zoom={mapZoom} />
                </MapContainer>
              )}
            </Box>
            
            {/* Selected location display */}
            <Box sx={{ mt: 1 }}>
              {selectedLocation && (
                <Chip 
                  icon={<LocationOnIcon />} 
                  label={selectedLocation.name}
                  onDelete={handleRemoveLocation}
                  sx={{ mb: 2, maxWidth: '100%', height: 'auto', py: 1, '& .MuiChip-label': { whiteSpace: 'normal' } }}
                />
              )}
              
              <Button
                fullWidth
                variant="contained"
                disableElevation
                onClick={handleLocationClose}
                disabled={!selectedLocation}
                sx={{
                  textTransform: 'none',
                  fontWeight: 'bold',
                  borderRadius: '8px',
                  py: 1,
                  bgcolor: '#1976d2',
                  '&:hover': {
                    bgcolor: '#1565c0',
                  },
                  '&.Mui-disabled': {
                    bgcolor: '#e4e6eb',
                    color: '#bcc0c4',
                  }
                }}
              >
                Confirm Location
              </Button>
            </Box>
          </Popover>

          {/* Hidden file input with multiple option enabled */}
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileSelect}
            accept="image/*"
            multiple
          />

          {/* Post button */}
          <Button
            fullWidth
            variant="contained"
            disableElevation
            disabled={(!postText.trim() && selectedMedia.length === 0) || isPosting}
            onClick={handleSubmitPost}
            sx={{
              textTransform: 'none',
              fontWeight: 'bold',
              borderRadius: '16px',
              py: 1.5,
              bgcolor: '#1976d2',
              '&:hover': {
                bgcolor: '#1565c0',
              },
              '&.Mui-disabled': {
                bgcolor: '#e4e6eb',
                color: '#bcc0c4',
              }
            }}
          >
            {isPosting ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Post'
            )}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default CreatePost;