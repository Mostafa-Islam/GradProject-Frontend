import { Box, Typography, Button, Card, CardContent, Container } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const features = [
    {
        title: 'Optimal Route Planning',
        description: 'Our AI algorithms analyze your preferences to craft the most efficient route, saving you time and effort.',
        icon: '🗺️'
    },
    {
        title: 'Personalize Your Adventure',
        description: 'Shape your journey by freely adding, editing, or deleting activities from your itinerary.',
        icon: '✨'
    },
    {
        title: 'Local Cuisine Recommendations',
        description: 'Discover local cuisines and hidden gems recommended by our AI, tailored to your taste.',
        icon: '🍽️'
    },
];

const MotionCard = motion(Card);

export default function AiToolSection() {
    return (
        <Box 
            sx={{ 
                pt: { xs: 8, md: 8 },
                pb: { xs: 2, md: 2 },
                background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: 6 }}>
                    <Typography 
                        variant="h3" 
                        fontWeight="bold" 
                        gutterBottom
                        sx={{
                            background: 'linear-gradient(45deg, #1a1a1a 30%, #333 90%)',
                            backgroundClip: 'text',
                            textFillColor: 'transparent',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            mb: 2
                        }}
                    >
                        The only tool you will need!
                    </Typography>
                    <Typography 
                        variant="h6" 
                        sx={{ 
                            color: 'text.secondary', 
                            maxWidth: 700, 
                            mx: 'auto',
                            lineHeight: 1.6
                        }}
                    >
                        Say goodbye to the stress of planning and hello to personalized recommendations, 
                        efficient itineraries, and seamless dining experiences.
                    </Typography>
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: { xs: 4, md: 3 },
                        maxWidth: 1200,
                        mx: 'auto',
                    }}
                >
                    {features.map((feature, index) => (
                        <MotionCard
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            variant="outlined"
                            sx={{
                                borderRadius: 4,
                                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                                width: { xs: '100%', sm: '45%', md: '30%' },
                                minWidth: 280,
                                maxWidth: 345,
                                flexGrow: 1,
                                transition: 'transform 0.3s ease-in-out',
                                '&:hover': {
                                    transform: 'translateY(-8px)',
                                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                                }
                            }}
                        >
                            <CardContent sx={{ p: 4 }}>
                                <Box
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 2,
                                        mb: 1
                                    }}
                                >
                                    <Typography 
                                        variant="h1" 
                                        sx={{ 
                                            fontSize: '2rem',
                                            margin: 0,
                                            lineHeight: 1
                                        }}
                                    >
                                        {feature.icon}
                                    </Typography>
                                    <Typography 
                                        variant="h5" 
                                        fontWeight="bold"
                                        sx={{ 
                                            margin: 0,
                                            lineHeight: 1.2
                                        }}
                                    >
                                        {feature.title}
                                    </Typography>
                                </Box>
                                <Typography 
                                    variant="body1" 
                                    color="text.secondary"
                                    sx={{ lineHeight: 1.6 }}
                                >
                                    {feature.description}
                                </Typography>
                            </CardContent>
                        </MotionCard>
                    ))}
                </Box>

                <Box 
                    sx={{ 
                        textAlign: 'center',
                        mt: 6,
                        mb: 0
                    }}
                >
                    <RouterLink to='../trip-planner' style={{ textDecoration: 'none' }}>
                        <Button
                            variant="contained"
                            size="large"
                            aria-label="Redirect to AI planning tool"
                            sx={{
                                background: 'linear-gradient(45deg, #1a1a1a 30%, #333 90%)',
                                color: 'white',
                                px: 6,
                                py: 2,
                                borderRadius: 8,
                                fontSize: '1.1rem',
                                fontWeight: 'bold',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                                '&:hover': {
                                    background: 'linear-gradient(45deg, #333 30%, #1a1a1a 90%)',
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 6px 25px rgba(0,0,0,0.2)',
                                },
                                transition: 'all 0.3s ease-in-out'
                            }}
                        >
                            Start Planning Now →
                        </Button>
                    </RouterLink>
                </Box>
            </Container>
        </Box>
    );
}
