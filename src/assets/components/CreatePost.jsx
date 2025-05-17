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
  Chip
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageIcon from '@mui/icons-material/Image';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PublicIcon from '@mui/icons-material/Public';
import SearchIcon from '@mui/icons-material/Search';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import userAvatar from '../hazem.jpg';
import EmojiPicker from 'emoji-picker-react';
// Install these packages:
// npm install react-leaflet leaflet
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
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [mediaPreview, setMediaPreview] = useState(null);
  const [isPosting, setIsPosting] = useState(false);
  const [emojiAnchorEl, setEmojiAnchorEl] = useState(null);
  const [locationAnchorEl, setLocationAnchorEl] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const [mapZoom, setMapZoom] = useState(13);
  const [markerPosition, setMarkerPosition] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMapLoading, setIsMapLoading] = useState(false);
  const fileInputRef = useRef(null);
  const textFieldRef = useRef(null);
  
  // Handle media file selection
  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setSelectedMedia(file);
    
    // Create preview URL
    const fileReader = new FileReader();
    fileReader.onload = () => {
      setMediaPreview(fileReader.result);
    };
    fileReader.readAsDataURL(file);
  };

  // Handle submitting the post
  const handleSubmitPost = () => {
    if (!postText.trim() && !selectedMedia) return;
    
    setIsPosting(true);
    
    // Create new post object
    const newPost = {
      user: {
        name: 'Mohamed Hazem',
        avatar: userAvatar
      },
      time: new Date(),
      contentType: selectedMedia ? 'image' : 'text',
      contentSrc: mediaPreview,
      text: postText,
      isFirstPost: true,
      likeCount: 0,
      location: selectedLocation // Add the location data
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
    setSelectedMedia(null);
    setMediaPreview(null);
    setEmojiAnchorEl(null);
    setSelectedLocation(null);
    setMarkerPosition(null);
  };

  // Trigger file input click for image selection
  const handleImageButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.accept = 'image/*';
      fileInputRef.current.click();
    }
  };

  // Remove selected media
  const handleRemoveMedia = () => {
    setSelectedMedia(null);
    setMediaPreview(null);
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
              startIcon={<PublicIcon fontSize="small" />}
              endIcon={<KeyboardArrowDownIcon fontSize="small" />}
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
              Public
            </Button>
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

          {/* Media preview */}
          {mediaPreview && (
            <Box 
              sx={{ 
                position: 'relative', 
                mb: 2, 
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #eee'
              }}
            >
              <Box
                component="img"
                src={mediaPreview}
                alt="Post preview"
                sx={{ width: '100%', maxHeight: '250px', objectFit: 'contain' }}
              />
              <IconButton
                onClick={handleRemoveMedia}
                disabled={isPosting}
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  bgcolor: 'rgba(0,0,0,0.7)',
                  color: '#fff',
                  '&:hover': {
                    bgcolor: 'rgba(0,0,0,0.8)',
                  }
                }}
              >
                <CloseIcon />
              </IconButton>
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

          {/* Hidden file input */}
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            onChange={handleFileSelect}
            accept="image/*"
          />

          {/* Post button */}
          <Button
            fullWidth
            variant="contained"
            disableElevation
            disabled={(!postText.trim() && !selectedMedia) || isPosting}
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