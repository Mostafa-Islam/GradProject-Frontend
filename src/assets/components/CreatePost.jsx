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
  Popover
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ImageIcon from '@mui/icons-material/Image';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import PublicIcon from '@mui/icons-material/Public';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import userAvatar from '../hazem.jpg';
import EmojiPicker from 'emoji-picker-react';

const CreatePost = ({ open, onClose, onPostCreated }) => {
  const [postText, setPostText] = useState('');
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [mediaPreview, setMediaPreview] = useState(null);
  const [isPosting, setIsPosting] = useState(false);
  const [emojiAnchorEl, setEmojiAnchorEl] = useState(null);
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
        name: 'Mohamed Hazem', // Match the same name as in Profile filtering
        avatar: userAvatar
      },
      time: new Date(),
      contentType: selectedMedia ? 'image' : 'text',
      contentSrc: mediaPreview,
      text: postText,
      isFirstPost: true,
      likeCount: 0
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
                <IconButton color="error" disabled={isPosting}>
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