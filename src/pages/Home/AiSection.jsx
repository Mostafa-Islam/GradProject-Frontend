import { Box, Typography, Button, Card, CardContent } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
const features = [
    {
        title: 'Optimal Route Planning',
        description: 'Our AI algorithms analyze your preferences to craft the most efficient route, saving you time and effort.',
    },
    {
        title: 'Personalize Your Adventure',
        description: 'Shape your journey by freely adding, editing, or deleting activities from your itinerary.',
    },
    {
        title: 'Local Cuisine Recommendations',
        description: 'Discover local cuisines and hidden gems recommended by our AI, tailored to your taste.',
    },
];

export default function AiToolSection() {
    return (
        <Box sx={{ px: 2, py: 6, textAlign: 'center', mt: 100 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                The only tool you will need!
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto', mb: 4 }}>
                Say goodbye to the stress of planning and hello to personalized recommendations, efficient itineraries, and seamless dining experiences.
            </Typography>

            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: { xs: 3, md: 2 },
                    maxWidth: 1080,
                    mx: 'auto',
                }}
            >
                {features.map((feature, index) => (
                    <Card
                        key={index}
                        variant="outlined"
                        sx={{
                            borderRadius: 3,
                            boxShadow: 1,
                            width: { xs: '100%', sm: '45%', md: '30%' },
                            minWidth: 280,
                            maxWidth: 345,
                            flexGrow: 1,
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6" fontWeight="bold" gutterBottom>
                                {feature.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {feature.description}
                            </Typography>
                        </CardContent>
                    </Card>
                ))}
            </Box>

            <Box mt={5}>
                <RouterLink to='trip-planner' style={{ textDecoration: 'none' }}>
                    <Button
                        variant="contained"
                        size="large"
                        aria-label="Redirect to AI planning tool"
                        sx={{
                            backgroundColor: 'black',
                            color: 'white',
                            px: 4,
                            py: 1.5,
                            borderRadius: 5,
                            '&:hover': {
                                backgroundColor: '#333',
                            },
                        }}
                    >
                        REDIRECT TO AI →
                    </Button>
                </RouterLink>
            </Box>
        </Box>
    );
}
