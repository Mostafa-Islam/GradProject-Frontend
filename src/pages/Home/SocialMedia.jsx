import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import LanguageIcon from '@mui/icons-material/Language';
import ShareIcon from '@mui/icons-material/Share';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import GroupsIcon from '@mui/icons-material/Groups';
import Button from '@mui/material/Button';
import SocialMediaImage from '../../assets/images/SocialMedia.png';

const data = [
    'Social media Platform',
    'Share Your Posts',
    'Connect to Friends',
    'Colab with Your Friends'
];

const description = [
    'Social media platform built for explorers like you. Share your adventures, connect with like-minded travelers.',
    'Our platform allows you to post about your trips with photos, captions, and even travel tips.',
    'Connect with friends and make new ones who share your passion for exploration. Add friends to your network, comment on their posts.',
    'Start a group with your friends, with your own preferences and travel together.'
];

const Icons = [
    <LanguageIcon key="language" />,
    <ShareIcon key="share" />,
    <PersonAddIcon key="personAdd" />,
    <GroupsIcon key="groups" />
];

export default function OutlinedCard() {
    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#E6E4EF',
            width: '100%',
            padding: 0,
            paddingTop: 10,
            paddingBottom: 10,
            margin: 0,
            marginTop: '64px', // Aligning below the AppBar (height of AppBar)
            top: 0,
            left: 0,
            right: 0,
        }}>
            <Grid container spacing={2} alignItems="center" justifyContent="center" sx={{ maxWidth: '90%' }}>
                {/* Left side: Heading + Cards */}
                <Grid item xs={12} md={8}>
                    <Typography variant="h1" sx={{
                        fontFamily: "sans-serif",
                        color: '#272665',
                        fontSize: 40,
                        fontWeight: 900,
                        textAlign: 'left',
                        lineHeight: 1,
                        textTransform: 'uppercase',
                        paddingBottom: 3,
                        paddingTop: 3,
                        marginLeft: '0%',
                        maxWidth: { xs: '100%', md: '50%' }
                    }}>
                        Join Our Social Media Platform
                    </Typography>
                    <Grid container spacing={2} justifyContent="flex-start" >
                        {data.map((title, index) => (
                            <Grid item xs={12} sm={4.5} key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
                                <Card variant="outlined" sx={{
                                    backgroundColor: 'transparent',
                                    height: '100%',
                                    borderRadius: 4,
                                    boxShadow: '2',
                                }}>
                                    <CardContent>
                                        <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 1 }}>
                                            {React.cloneElement(Icons[index], { fontSize: "large", sx: { color: '#272665' } })}
                                            <Typography gutterBottom sx={{
                                                fontFamily: "sans-serif",
                                                color: '#272665',
                                                fontSize: 24,
                                                fontWeight: 900,
                                                marginLeft: 2,
                                                lineHeight: 1,
                                                maxWidth: { xs: '100%', md: '70%' }
                                            }}>
                                                {title}
                                            </Typography>
                                        </Box>
                                        <Typography sx={{
                                            fontFamily: "sans-serif",
                                            color: '#272665',
                                            fontSize: 16,
                                            fontWeight: 300,
                                            marginLeft: 2,
                                            lineHeight: 1
                                        }}>
                                            {description[index]}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                    <Button sx={{
                        backgroundColor: '#272665',
                        color: '#fff',
                        borderRadius: 5,
                        px: 3,
                        py: 1.5,
                        marginTop: 4,
                        '&:hover': {
                            backgroundColor: '#1e1c4f'
                        }
                    }}>
                        SOCIAL MEDIA PLATFORM →
                    </Button>
                </Grid>

                {/* Right side: Image */}
                <Grid item xs={12} md={4} sx={{
                    display: { xs: 'none', md: 'flex' }, justifyContent: 'center', alignItems: 'center', marginTop: {
                        xs: 0,
                        md: 0
                    }
                }}>
                    <img src={SocialMediaImage} alt="Social Media" style={{ width: '100%' }} />
                </Grid>
            </Grid>
        </Box >
    );
}
