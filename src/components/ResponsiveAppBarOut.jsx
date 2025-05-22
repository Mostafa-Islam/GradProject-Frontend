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
import { Link as RouterLink } from 'react-router-dom';
import Logo from '../assets/images/Logo.png';
import LoginModal from '../pages/Auth/SignIn/LoginModal.jsx';
import RegisterModal from '../pages/Auth/SignUp/RegisterModal.jsx';
import OtpModal from '../pages/Auth/Otp/OtpModal.jsx';
import ResetPasswordModal from '../pages/Auth/Otp/ResetPasswordModal.jsx';

const pages = [
  { label: 'Discover', path: '/discover' },
  { label: 'Trip Planner', path: '/trip-planner' },
  { label: 'Feed', path: '/feed' },
  { label: 'Trending Trips', path: '/trending-trips' },
];

const settings = [
  { label: 'Profile', path: '/profile' },
  { label: 'Logout', action: 'logout' },
];

function ResponsiveAppBarOut() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [user, setUser] = React.useState(null);
  const [showLogin, setShowLogin] = React.useState(false);
  const [showRegister, setShowRegister] = React.useState(false);
  const [showOtp, setShowOtp] = React.useState(false);
  const [showResetPassword, setShowResetPassword] = React.useState(false);

  const openLogin = () => {
    setShowRegister(false);
    setShowOtp(false);
    setShowLogin(true);
    setShowResetPassword(false);
  };

  const openRegister = () => {
    setShowLogin(false);
    setShowOtp(false);
    setShowRegister(true);
    setShowResetPassword(false);
  };

  const openOtp = () => {
    setShowLogin(false);
    setShowRegister(false);
    setShowOtp(true);
    setShowResetPassword(false);
  };

  const openResetPassword = () => {
    setShowLogin(false);
    setShowRegister(false);
    setShowOtp(false);
    setShowResetPassword(true);
  };

  const closeAll = () => {
    setShowLogin(false);
    setShowRegister(false);
    setShowOtp(false);
    setShowResetPassword(false);
  };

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

  const handleSettingClick = (setting) => {
    if (setting.action === 'logout') {
      setUser(null);
      handleCloseUserMenu();
    }
  };

  return (
    <AppBar position="fixed" sx={{ backgroundColor: '#FEFFFF', width: '100%', top: 0 }}>
      <Container maxWidth="xl" sx={{ p: 0 }}>
        {showLogin && <LoginModal open onClose={closeAll} onSwitchToRegister={openRegister} onSwitchToOtp={openOtp} />}
        {showRegister && <RegisterModal open onClose={closeAll} onSwitchToLogin={openLogin} />}
        {showOtp && <OtpModal open onClose={closeAll} onSwitchToLogin={openLogin} onSwitchToResetPassword={openResetPassword} />}
        {showResetPassword && <ResetPasswordModal open onClose={closeAll} onSwitchToOtp={openOtp} onSwitchToRegister={openRegister} />}

        <Toolbar disableGutters sx={{ display: 'flex', justifyContent: 'space-between' }}>
          {/* Mobile Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' }, justifyContent: 'flex-start' }}>
            <IconButton
              size="large"
              aria-label="menu"
              onClick={handleOpenNavMenu}
              sx={{ color: '#1E1E1E' }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map(({ label, path }) => (
                <RouterLink to={path} key={label} style={{ textDecoration: 'none' }}>
                  <MenuItem
                    onClick={handleCloseNavMenu}
                    sx={{
                      textAlign: 'center',
                      fontSize: '15px',
                      width: '100%',
                      '&:hover': {
                        backgroundColor: 'transparent',
                        color: '#147DFF',
                        transition: 'color 0.3s ease',
                      },
                      color: '#1E1E1E',
                      textTransform: 'capitalize',
                      fontWeight: 600,
                    }}
                  >
                    {label}
                  </MenuItem>
                </RouterLink>
              ))}
            </Menu>
          </Box>

          {/* Desktop Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-start' }}>
            {pages.map(({ label, path }) => (
              <RouterLink to={path} key={label} style={{ textDecoration: 'none' }}>
                <Button
                  sx={{
                    my: 2,
                    mx: { md: '1px', lg: '10px' },
                    color: '#1E1E1E',
                    textTransform: 'capitalize',
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: 'transparent',
                      color: '#147DFF',
                      transition: 'color 0.3s ease',
                    },
                  }}
                >
                  {label}
                </Button>
              </RouterLink>
            ))}
          </Box>

          {/* Logo */}
          <IconButton
            onClick={() => (window.location.href = '/')}
            sx={{
              position: 'absolute',
              left: '50%',
              transform: 'translateX(-50%)',
              padding: 0,
              '&:hover': { backgroundColor: 'transparent' },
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
                transition: 'transform 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.2)',
                },
              }}
            />
          </IconButton>

          {/* Right Side */}
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            {user ? (
              <>
                <Tooltip title="Open settings">
                  <IconButton onClick={handleOpenUserMenu}>
                    <Avatar alt={user?.name || 'User'} src={user?.avatarUrl || '/static/images/avatar/2.jpg'} />
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{ mt: '40px' }}
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                  anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                >
                  {settings.map((setting) => (
                    <MenuItem
                      key={setting.label}
                      onClick={() => {
                        handleCloseUserMenu();
                        if (setting.path) {
                          window.location.href = setting.path;
                        } else {
                          handleSettingClick(setting);
                        }
                      }}
                    >
                      <Typography sx={{ textAlign: 'center', fontWeight: 700 }}>
                        {setting.label}
                      </Typography>
                    </MenuItem>
                  ))}
                </Menu>
              </>
            ) : (
              <Button
                sx={{
                  textTransform: 'none',
                  borderRadius: 5,
                  padding: '6px 16px',
                  backgroundColor: 'black',
                  color: 'white',
                  fontWeight: 600,
                  marginRight: 2,
                  '&:hover': {
                    transform: 'scale(1.1)',
                    transition: 'transform 0.3s ease',
                  },
                }}
                onClick={openLogin}
              >
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default ResponsiveAppBarOut;
