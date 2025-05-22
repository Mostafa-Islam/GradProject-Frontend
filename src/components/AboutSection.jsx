import React from 'react';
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
  Tooltip
} from '@mui/material';
import {
  LocationOn,
  FavoriteBorder,
  CalendarMonth,
  WorkOutline,
  Edit
} from '@mui/icons-material';

const AboutSection = ({ user }) => {
  return (
    <Card variant="outlined" sx={{ p: 2 }}>
      <CardContent>
        {/* Name + Username + Edit Icon */}
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography variant="h6" fontWeight="bold">
              {user.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              @{user.username}
            </Typography>
          </Box>
          <Tooltip title="Edit Profile">
            <IconButton size="small">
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
  );
};

export default AboutSection;
