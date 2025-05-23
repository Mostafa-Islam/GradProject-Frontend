import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Skeleton,
  Alert,
  Stack
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { api } from "../../../services/api";

const DestinationCard = ({ destination }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  
  const toggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };
  
  return (
    <Card 
      sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        height: '100%',
        cursor: 'pointer',
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'translateY(-5px)'
        }
      }}
    >
      <Box 
        sx={{ 
          position: 'relative',
          width: { xs: '100%', sm: '40%' },
          minHeight: { xs: 200, sm: 'auto' }
        }}
      >
        <CardMedia
          component="img"
          image={destination.image}
          alt={destination.name}
          sx={{ 
            height: '100%',
            transition: 'transform 0.3s ease',
            '&:hover': {
              transform: 'scale(1.05)'
            }
          }}
        />
        <IconButton
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: 'white',
            '&:hover': {
              bgcolor: 'white'
            }
          }}
          onClick={toggleFavorite}
        >
          {isFavorite ? 
            <FavoriteIcon color="primary" /> : 
            <FavoriteBorderIcon />
          }
        </IconButton>
      </Box>
      
      <Box sx={{ width: { xs: '100%', sm: '60%' } }}>
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom fontWeight="bold">
            {destination.name}
          </Typography>
          
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {destination.activities.map((activity, index) => (
              <Chip 
                key={index} 
                label={activity} 
                sx={{ 
                  my: 0.5, 
                  bgcolor: 'background.default',
                  '&:hover': {
                    bgcolor: 'action.hover'
                  }
                }}
              />
            ))}
          </Stack>
        </CardContent>
      </Box>
    </Card>
  );
};

const TrendingPlaces = () => {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const data = await api.getTrendingPlaces();
        setPlaces(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load trending places');
        setLoading(false);
      }
    };
    
    fetchPlaces();
  }, []);
  
  return (
    <Box sx={{ mb: 6 }}>
      <Typography 
        variant="h4" 
        component="h2" 
        gutterBottom 
        fontWeight="bold"
        sx={{ mb: 3 }}
      >
        Must-dos in trending places
      </Typography>
      
      {loading && (
        <Grid container spacing={3}>
          {[1, 2, 3, 4].map((item) => (
            <Grid item xs={12} md={6} key={item}>
              <Skeleton variant="rectangular" height={250} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      )}
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      
      {!loading && !error && (
        <Grid container spacing={3}>
          {places.map((place) => (
            <Grid 
              item 
              xs={12} 
              md={6} 
              key={place.id}
              sx={{ 
                opacity: 0, 
                animation: 'fadeIn 0.5s forwards',
                animationDelay: `${place.id * 0.1}s`
              }}
            >
              <DestinationCard destination={place} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default TrendingPlaces;