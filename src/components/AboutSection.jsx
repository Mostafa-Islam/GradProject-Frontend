import React, { useState, useRef, useEffect } from 'react';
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
  CircularProgress
} from '@mui/material';
import {
  LocationOn,
  FavoriteBorder,
  CalendarMonth,
  WorkOutline,
  Edit,
  Close,
  PhotoCamera,
  Cake,
  Public
} from '@mui/icons-material';

const AboutSection = ({ userData, onUpdateUser }) => {
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [editedUser, setEditedUser] = useState(userData || {});
  const fileInputRef = useRef(null);
  const [inputValue, setInputValue] = useState('');

  // Format date to "Month, Year" format
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  // Format birthdate to "Month Day, Year" format
  const formatBirthDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Update editedUser when userData changes
  useEffect(() => {
    if (userData) {
      setEditedUser(userData);
    }
  }, [userData]);

  // Available preference options
  const preferenceOptions = [
    'Beaches', 'Hiking', 'Camping', 'Skiing', 'Shopping', 'Mountains',
    'History', 'Art', 'Music', 'Sports', 'Cooking', 'Reading', 'Travel',
    'Photography', 'Gaming', 'Fitness', 'Culture', 'Adventure', 'Nightlife'
  ];

  const handleOpenEditDialog = () => {
    setEditedUser(userData || {});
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
    if (value && !editedUser.preferences?.includes(value)) {
      setEditedUser({
        ...editedUser,
        preferences: [...(editedUser.preferences || []), value]
      });
      setInputValue('');
    }
  };

  const handleRemovePreference = (preferenceToRemove) => {
    setEditedUser({
      ...editedUser,
      preferences: (editedUser.preferences || []).filter(pref => pref !== preferenceToRemove)
    });
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditedUser({
          ...editedUser,
          profilePhoto: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = () => {
    onUpdateUser(editedUser);
    handleCloseEditDialog();
  };

  if (!userData) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Card variant="outlined" sx={{ p: 2 }}>
        <CardContent>
          {/* Name + Username + Edit Icon */}
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Box>
              <Typography variant="h6" fontWeight="bold">
                {userData.name || 'No Name'}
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
            {userData.bio || 'No bio available'}
          </Typography>

          <Divider sx={{ my: 2 }} />

          {/* Info Section */}
          <Box display="flex" flexDirection="column" gap={1}>
            <Box display="flex" alignItems="center" gap={1}>
              <CalendarMonth fontSize="small" />
              <Typography variant="body2">Joined {formatDate(userData.created_at)}</Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1}>
              <Cake fontSize="small" />
              <Typography variant="body2">Born {formatBirthDate(userData.birth_date)}</Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1}>
              <Public fontSize="small" />
              <Typography variant="body2">{userData.country || 'No country set'}</Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1}>
              <FavoriteBorder fontSize="small" />
              <Typography variant="body2">{userData.marital_status || 'N/A'}</Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Preferences */}
          <Typography variant="subtitle2" fontWeight="medium" gutterBottom>
            Preferences
          </Typography>
          <Box display="flex" gap={1} flexWrap="wrap">
            {userData.labels?.length > 0 ? (
              userData.labels.map((pref, index) => (
                <Chip
                  key={pref.id}
                  label={pref.label_name}
                  variant="outlined"
                  size="small"
                  sx={{ borderRadius: '12px' }}
                />
              ))
            ) : (
              <Typography variant="body2">No preferences set</Typography>
            )}
          </Box>

          {/* <Divider sx={{ my: 2 }} /> */}

          {/* Photos and Videos */}
          {/* <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="subtitle1" fontWeight="medium">Photos and videos</Typography>
            <Typography variant="caption" color="primary" sx={{ cursor: 'pointer' }}>SEE ALL</Typography>
          </Box>

          <Grid container spacing={1}>
            {userData.photos?.length > 0 ? (
              userData.photos.slice(0, 4).map((photo, i) => (
                <Grid item xs={3} key={i}>
                  <Avatar
                    variant="rounded"
                    src={photo}
                    sx={{ width: '100%', height: 60 }}
                  />
                </Grid>
              ))
            ) : (
              <Typography variant="body2">No photos available</Typography>
            )}
          </Grid> */}
        </CardContent>
      </Card>

      {/* Edit Profile Dialog */}
      <Dialog
        open={openEditDialog}
        onClose={handleCloseEditDialog}
        fullWidth
        maxWidth="sm"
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
                badgeContent={
                  <IconButton
                    size="small"
                    onClick={() => fileInputRef.current?.click()}
                    sx={{ bgcolor: 'background.paper' }}
                  >
                    <PhotoCamera fontSize="small" />
                  </IconButton>
                }
              >
                <Avatar
                  src={editedUser.profilePhoto}
                  sx={{ width: 100, height: 100 }}
                />
              </Badge>
            </Box>

            {/* Name field */}
            <TextField
              label="Name"
              name="name"
              value={editedUser.name || ''}
              onChange={handleInputChange}
              fullWidth
            />

            {/* Bio field */}
            <TextField
              label="Bio"
              name="bio"
              value={editedUser.bio || ''}
              onChange={handleInputChange}
              fullWidth
              multiline
              rows={3}
            />

            {/* Birth Date field */}
            <TextField
              label="Birth Date"
              name="birth_date"
              type="date"
              value={editedUser.birth_date ? new Date(editedUser.birth_date).toISOString().split('T')[0] : ''}
              onChange={handleInputChange}
              fullWidth
              InputLabelProps={{
                shrink: true,
              }}
            />

            {/* Country field */}
            <TextField
              label="Country"
              name="country"
              value={editedUser.country || ''}
              onChange={handleInputChange}
              fullWidth
              InputProps={{
                startAdornment: <Public color="action" sx={{ mr: 1 }} />,
              }}
            />

            {/* Location field */}
            <TextField
              label="Location"
              name="location"
              value={editedUser.location || ''}
              onChange={handleInputChange}
              fullWidth
              InputProps={{
                startAdornment: <LocationOn color="action" sx={{ mr: 1 }} />,
              }}
            />

            {/* Job field */}
            <TextField
              label="Job"
              name="job"
              value={editedUser.job || ''}
              onChange={handleInputChange}
              fullWidth
              InputProps={{
                startAdornment: <WorkOutline color="action" sx={{ mr: 1 }} />,
              }}
            />

            {/* Relationship Status */}
            <FormControl fullWidth>
              <InputLabel>Relationship Status</InputLabel>
              <Select
                name="marital_status"
                value={editedUser.marital_status || ''}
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
                {editedUser.preferences?.map((pref, i) => (
                  <Chip
                    key={i}
                    label={pref}
                    onDelete={() => handleRemovePreference(pref)}
                    size="small"
                    sx={{ borderRadius: '16px', bgcolor: 'action.selected' }}
                  />
                ))}
              </Box>

              <Autocomplete
                options={preferenceOptions.filter(option => !editedUser.preferences?.includes(option))}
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

// Demo with sample data
export default function App() {
  const [user, setUser] = useState({
    name: "Mohamed Hazem",
    username: "mohamedhazem",
    bio: "A passionate traveler and adventure seeker 🌍 I've been to over 25 countries and counting, with a love for exploring hidden gems, meeting new people, and discovering unique cultures.",
    location: "Alexandria, Egypt",
    joined: "March 2020",
    dateOfBirth: "1995-06-15",
    relationship: "Single",
    preferences: ["Beaches", "Hiking", "Camping", "Skiing"]
  });

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4">
        <AboutSection user={user} onUpdateUser={handleUpdateUser} />
      </div>
    </div>
  );
}