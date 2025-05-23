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
  Rating,
  Skeleton,
  Alert,
  Stack,
  Fab
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { api } from "../../../services/api";

const TourCard = ({ tour }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  
  const toggleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };
  
  return (
    <Card 
      sx={{ 
        height: '100%',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
        }
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height={180}
          image={tour.image}
          alt={tour.title}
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
        <Typography 
          variant="h3" 
          component="div"
          sx={{
            position: 'absolute',
            bottom: 8,
            left: 8,
            color: 'white',
            fontWeight: 'bold',
            textShadow: '0 1px 3px rgba(0,0,0,0.5)'
          }}
        >
          {tour.id}
        </Typography>
      </Box>
      
      <CardContent>
        <Chip 
          label={tour.locationTag} 
          size="small"
          sx={{ 
            bgcolor: 'success.light',
            color: 'success.dark',
            mb: 1,
            fontWeight: 500
          }}
        />
        
        <Typography 
          variant="subtitle1" 
          component="h3" 
          gutterBottom
          sx={{ fontWeight: 'bold', lineHeight: 1.3 }}
        >
          {tour.title}
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Typography variant="body2" mr={1}>
            {tour.rating.toFixed(1)}
          </Typography>
          <Rating 
            value={tour.rating} 
            precision={0.5} 
            readOnly
            size="small"
            sx={{
              color: 'secondary.main',
              mr: 0.5
            }}
          />
          <Typography variant="body2" color="text.secondary">
            ({tour.reviews})
          </Typography>
        </Box>
        
        <Typography variant="body2" color="text.secondary">
          From <Typography component="span" variant="subtitle2" fontWeight="bold">${tour.price}</Typography>
        </Typography>
      </CardContent>
    </Card>
  );
};

const RecommendedSection = ({ title, subtitle, filter, isPopular = false }) => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchTours = async () => {
      try {
        let data;
        if (isPopular) {
          data = await api.getPopularExperiences();
        } else {
          data = await api.getRecommendedTours(filter);
        }
        
        setTours(data);
        setLoading(false);
      } catch (err) {
        setError(`Failed to load ${title}`);
        setLoading(false);
      }
    };
    
    fetchTours();
  }, [title, filter, isPopular]);
  
  return (
    <Box sx={{ mb: 6, position: 'relative' }}>
      <Box sx={{ mb: 3 }}>
        <Typography 
          variant="h4" 
          component="h2" 
          fontWeight="bold"
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body1" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>
      
      {loading && (
        <Grid container spacing={2}>
          {[1, 2, 3, 4].map((item) => (
            <Grid item xs={12} sm={6} md={3} key={item}>
              <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 2, mb: 1 }} />
              <Skeleton variant="text" width="30%" />
              <Skeleton variant="text" width="80%" />
              <Skeleton variant="text" width="60%" />
            </Grid>
          ))}
        </Grid>
      )}
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      
      {!loading && !error && tours.length === 0 && (
        <Alert severity="info">
          No tours found for your criteria.
        </Alert>
      )}
      
      {!loading && !error && tours.length > 0 && (
        <Box sx={{ position: 'relative' }}>
          <Grid container spacing={2}>
            {tours.map((tour, index) => (
              <Grid 
                item 
                xs={12} 
                sm={6} 
                md={3} 
                key={tour.id}
                sx={{ 
                  opacity: 0, 
                  animation: 'fadeIn 0.5s forwards',
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <TourCard tour={tour} />
              </Grid>
            ))}
          </Grid>
          
          {tours.length > 4 && (
            <Fab
              size="small"
              color="default"
              aria-label="next"
              sx={{
                position: 'absolute',
                top: '50%',
                right: -20,
                transform: 'translateY(-50%)',
                boxShadow: 2
              }}
            >
              <NavigateNextIcon />
            </Fab>
          )}
        </Box>
      )}
    </Box>
  );
};

export default RecommendedSection;