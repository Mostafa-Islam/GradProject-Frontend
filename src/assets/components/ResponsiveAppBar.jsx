import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Logo from '../../assets/logo.png'

const pages = ['Discover', 'Trip Planner', 'Feed', 'Trending Trips'];
const settings = ['Profile', 'Logout'];

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <AppBar position="fixed" sx={{ backgroundColor: '#FEFFFF', width: '100%', top: 0, left: 0, right: 0, margin: 0 }}>
      <Container maxWidth="xl" sx={{ paddingLeft: 0, paddingRight: 0, mb: 0 }}>
        <Toolbar disableGutters sx={{ position: 'relative', display: 'flex', justifyContent: 'space-between' }}>
          {/* Labels in menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' }, justifyContent: 'flex-start' }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="#FFFFFF"
              sx={{ color: '#1E1E1E' }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu} sx={{
                  '&:hover': { backgroundColor: 'transparent' },
                  '& .MuiTouchRipple-root': {
                    color: '#147DFF',
                  },
                }}>
                  <Typography sx={{ textAlign: 'center', color: '#1E1E1E', fontWeight: 500, fontSize: '15px', '&:hover': { backgroundColor: 'transparent', color: '#147DFF', transition: 'color 0.3s ease' } }}>{page}</Typography>
                </MenuItem>
              ))}
            </Menu>

          </Box>
          {/* Labels in default mode */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-start' }}>
            {pages.map((page) => (
              <Button
                key={page}
                sx={{
                  my: 2, mx: {
                    md: '1px',  // Margin for medium screens (md)
                    lg: '10 px',  // Margin for large screens (lg)
                  }, color: '#1E1E1E', textTransform: 'capitalize', fontWeight: 600, '&:hover': { backgroundColor: 'transparent', color: '#147DFF', transition: 'color 0.3s ease' }

                }}
              >
                {page}
              </Button>
            ))}
          </Box>
          {/* Logo */}
          <IconButton
            onClick={() => window.location.href = '/'}
            sx={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              padding: 0,
              '&:hover': {
                backgroundColor: 'transparent',
              },
            }}
          >
            <Box
              component="img"
              src={Logo}
              alt="Logo"
              sx={{
                width: '160px',
                height: 'auto',
                cursor: 'pointer',
                transition: 'transform 0.3s ease', // Smooth transition
                '&:hover': {
                  transform: 'scale(1.2)', // Scaling effect
                  transformOrigin: 'center', // Ensure scaling happens from the center
                  transition: 'transform 0.3s ease', // Smooth transition
                  backgroundColor: 'transparent',
                },
              }}
            />
          </IconButton>

          {/* SHOULD BE LOGIN OR PROFILE PICTURE IF SIGNED IN */}
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end' }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} >
                <Avatar alt="M" src="/static/images/avatar/2.jpg" />
              </IconButton>
            </Tooltip>
            <Menu
              sx={{ mt: '40px', }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
            >
              {settings.map((setting) => (
                <MenuItem key={setting} onClick={handleCloseUserMenu}>
                  <Typography sx={{ textAlign: 'center', fontWeight: 700, }}>{setting}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar >

  );
}
export default ResponsiveAppBar;
