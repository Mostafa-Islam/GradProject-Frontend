import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Avatar,
  IconButton,
  Divider,
  Grid,
  Tooltip,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  Badge,
  Autocomplete,
  InputAdornment
} from '@mui/material';
import {
  LocationOn,
  FavoriteBorder,
  CalendarMonth,
  WorkOutline,
  Edit,
  Close,
  PhotoCamera
} from '@mui/icons-material';

const AboutSection = ({ user, onUpdateUser }) => {
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editedUser, setEditedUser] = useState({ ...user });
  const fileInputRef = useRef(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [inputValue, setInputValue] = useState('');

  // Available preference options
  const preferenceOptions = [
    'Beaches', 'Hiking', 'Camping', 'Skiing', 'Shopping', 'Mountains', 
    'History', 'Art', 'Music', 'Sports', 'Cooking', 'Reading', 'Travel',
    'Photography', 'Gaming', 'Fitness'
  ];

  const handleOpenEditDialog = () => {
    // Reset edited user to current user values when opening dialog
    setEditedUser({ ...user });
    setPreviewImage(null);
    setInputValue('');
    setOpenEditDialog(true);
  };

  const handleCloseEditDialog = () => {
    setOpenEditDialog(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedUser({
      ...editedUser,
      [name]: value
    });
  };

  const handleAddPreference = (event, value) => {
    if (value && !editedUser.preferences.includes(value)) {
      setEditedUser({
        ...editedUser,
        preferences: [...editedUser.preferences, value]
      });
      // Clear the input value after selection
      setInputValue('');
    }
  };

  const handleRemovePreference = (preferenceToRemove) => {
    setEditedUser({
      ...editedUser,
      preferences: editedUser.preferences.filter(pref => pref !== preferenceToRemove)
    });
  };

  const handleProfilePhotoClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
        setEditedUser({
          ...editedUser,
          profilePhoto: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = () => {
    // This will pass all edited user data to the parent component
    onUpdateUser(editedUser);
    handleCloseEditDialog();
  };

  return (
    <>
      <Card variant="outlined" sx={{ p: 2 }}>
        <CardContent>
          {/* Name + Username + Edit Icon */}
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box>
              <Typography variant="h6" fontWeight="bold">
                {user.name}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 300 }}>
                @{user.username}
              </Typography>
            </Box>
            <Tooltip title="Edit Profile">
              <IconButton size="small" onClick={handleOpenEditDialog}>
                <Edit fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Bio */}
          <Typography variant="body2" mt={2}>
            {user.bio}
          </Typography>

          <Divider sx={{ my: 2 }} />

          {/* Info Section */}
          <Box display="flex" flexDirection="column" gap={1}>
            <Box display="flex" alignItems="center" gap={1}>
              <LocationOn fontSize="small" />
              <Typography variant="body2">{user.location}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <CalendarMonth fontSize="small" />
              <Typography variant="body2">Joined {user.joined}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <WorkOutline fontSize="small" />
              <Typography variant="body2">Working at {user.job}</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <FavoriteBorder fontSize="small" />
              <Typography variant="body2">{user.relationship}</Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Preferences */}
          <Typography variant="subtitle2" fontWeight="medium" gutterBottom>
            Preferences
          </Typography>
          <Box display="flex" gap={1} flexWrap="wrap">
            {user.preferences.map((pref, i) => (
              <Chip
                key={i}
                label={pref}
                variant="outlined"
                size="small"
                sx={{ borderRadius: '12px' }}
              />
            ))}
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Photos and Videos */}
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="subtitle1" fontWeight="medium">Photos and videos</Typography>
            <Typography variant="caption" color="primary" sx={{ cursor: 'pointer' }}>SEE ALL</Typography>
          </Box>

          <Grid container spacing={1}>
            {user.photos.slice(0, 4).map((photo, i) => (
              <Grid item xs={3} key={i}>
                <Avatar
                  variant="rounded"
                  src={photo}
                  sx={{ width: '100%', height: 60 }}
                />
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Edit Profile Dialog */}
      <Dialog
        open={openEditDialog} 
        onClose={handleCloseEditDialog}
        fullWidth
        maxWidth="sm"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          '& .MuiPaper-root': {
            width: '680px',
            maxWidth: '95%',
            height: '85vh',
            maxHeight: '950px',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.2)',
            margin: '40px auto',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            backgroundColor: (theme) => theme.palette.background.paper,
          },
          '& .MuiBackdrop-root': {
            backgroundColor: (theme) => theme.palette.mode === 'dark' 
              ? 'rgba(0, 0, 0, 0.7)' 
              : 'rgba(255, 255, 255, 0.5)',
            backdropFilter: 'blur(8px)'
          }
        }}
      >
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">Edit Profile</Typography>
            <IconButton edge="end" onClick={handleCloseEditDialog} aria-label="close">
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            {/* Profile Photo Edit Section */}
            <Box display="flex" flexDirection="column" alignItems="center">
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              >
              </Badge>
            </Box>

            {/* Name field */}
            <TextField
              label="Name"
              name="name"
              value={editedUser.name}
              onChange={handleInputChange}
              fullWidth
              margin="normal"
            />
            
            {/* Username field - readonly with lighter text */}
            <TextField
              label="Username"
              name="username"
              value={editedUser.username}
              fullWidth
              InputProps={{
                startAdornment: <Typography color="text.secondary">@</Typography>,
                readOnly: true,
                sx: { 
                  color: 'text.secondary',
                  '& input': { fontWeight: 300 }
                }
              }}
              helperText="Username cannot be changed"
            />
            
            <TextField
              label="Bio"
              name="bio"
              value={editedUser.bio}
              onChange={handleInputChange}
              fullWidth
              multiline
              rows={3}
            />
            
            <TextField
              label="Location"
              name="location"
              value={editedUser.location}
              onChange={handleInputChange}
              fullWidth
              InputProps={{
                startAdornment: <LocationOn color="action" sx={{ mr: 1 }} />,
              }}
            />
            
            <TextField
              label="Job"
              name="job"
              value={editedUser.job}
              onChange={handleInputChange}
              fullWidth
              InputProps={{
                startAdornment: <WorkOutline color="action" sx={{ mr: 1 }} />,
              }}
            />
            
            <FormControl fullWidth>
              <InputLabel>Relationship Status</InputLabel>
              <Select
                name="relationship"
                value={editedUser.relationship}
                onChange={handleInputChange}
                label="Relationship Status"
              >
                <MenuItem value="Single">Single</MenuItem>
                <MenuItem value="In a relationship">In a relationship</MenuItem>
                <MenuItem value="Married">Married</MenuItem>
                <MenuItem value="It's complicated">It's complicated</MenuItem>
              </Select>
            </FormControl>

            {/* Preferences Section */}
            <Box>
              <Typography variant="subtitle2" gutterBottom>Preferences</Typography>
              <Box display="flex" flexWrap="wrap" gap={1} my={1}>
                {editedUser.preferences.map((pref, i) => (
                  <Chip
                    key={i}
                    label={pref}
                    onDelete={() => handleRemovePreference(pref)}
                    size="small"
                    sx={{ borderRadius: '16px', bgcolor: 'action.selected' }}
                  />
                ))}
              </Box>
              
              {/* Dropdown preferences selector with improved UX */}
              <Autocomplete
                options={preferenceOptions.filter(option => !editedUser.preferences.includes(option))}
                onChange={handleAddPreference}
                value={null}
                inputValue={inputValue}
                onInputChange={(event, newInputValue) => {
                  setInputValue(newInputValue);
                }}
                renderInput={(params) => 
                  <TextField 
                    {...params} 
                    label="Add preference" 
                    fullWidth 
                    size="small"
                  />
                }
                disableClearable
                forcePopupIcon
              />
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditDialog}>Cancel</Button>
          <Button 
            onClick={handleSaveChanges} 
            variant="contained"
            color="primary"
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Hidden file input for profile photo upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: 'none' }}
        accept="image/*"
      />
    </>
  );
};

export default AboutSection;