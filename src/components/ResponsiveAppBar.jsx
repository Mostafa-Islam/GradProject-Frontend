import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Modal from '@mui/material/Modal';
import Backdrop from '@mui/material/Backdrop';
import Fade from '@mui/material/Fade';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
import Logo from '../assets/images/Logo.png';
import LoginModal from '../pages/Auth/SignIn/LoginModal.jsx';
import RegisterModal from '../pages/Auth/SignUp/RegisterModal.jsx';
import OtpModal from '../pages/Auth/Otp/OtpModal.jsx';
import ResetPasswordModal from '../pages/Auth/Otp/ResetPasswordModal.jsx';
import UserAvatar from './UserAvatar';
import CurrencyConverter from './Currency';
import NotificationIcon from './Notification';
import localStorageService from '../services/localStorageService';

const pages = [
  { label: 'Discover', path: '/discover' },
  { label: 'Trip Planner', path: '/trip-planner' },
  { label: 'Feed', path: '/feed' },
  { label: 'Trending Trips', path: '/trending-trips' },
];

const settings = [
  { label: 'Profile', path: '/profile' },
  { label: 'My Trips', path: '/my-trips' },
  { label: 'Currency Converter', action: 'currency' },
  { label: 'Logout', action: 'logout' },
];

function ResponsiveAppBar() {
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [converterOpen, setConverterOpen] = React.useState(false);
  const [showLogin, setShowLogin] = React.useState(false);
  const [showRegister, setShowRegister] = React.useState(false);
  const [showOtp, setShowOtp] = React.useState(false);
  const [showResetPassword, setShowResetPassword] = React.useState(false);
  const [isAuthenticated, setIsAuthenticated] = React.useState(!!localStorageService.getItem('token'));

  // Add effect to check authentication status when token changes
  React.useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(!!localStorageService.getItem('token'));
    };

    // Check auth status every time the component mounts
    checkAuth();

    // Add event listener for storage changes
    window.addEventListener('storage', checkAuth);

    return () => {
      window.removeEventListener('storage', checkAuth);
    };
  }, []);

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

  const handleNavigation = (page) => {
    if ((page.path === '/feed' || page.path === '/trip-planner') && !isAuthenticated) {
      openLogin();
      return;
    }
    window.location.href = page.path;
    handleCloseNavMenu();
  };

  const handleMenuItemClick = (setting) => {
    if (setting.action === 'currency') {
      setConverterOpen(true);
    } else if (setting.action === 'logout') {
      localStorageService.removeItem('token');
      localStorageService.removeItem('refreshToken');
      localStorageService.removeItem('profilePicture');
      localStorageService.removeItem('userId');
      setIsAuthenticated(false);
    } else if (setting.path) {
      window.location.href = setting.path;
    }
    handleCloseUserMenu();
  };

  const handleCloseConverter = () => {
    setConverterOpen(false);
  };

  return (
    <AppBar position="fixed" sx={{
      backgroundColor: isDarkMode ? '#242526' : '#FEFFFF',
      width: '100%',
      top: 0,
      left: 0,
      right: 0,
      margin: 0,
      color: isDarkMode ? '#e4e6eb' : '#1E1E1E'
    }}>
      <Container maxWidth="xl" sx={{ paddingLeft: 0, paddingRight: 0, mb: 0 }}>
        {showLogin && <LoginModal
          open
          onClose={closeAll}
          onSwitchToRegister={openRegister}
          onSwitchToOtp={openOtp}
          onLoginSuccess={() => {
            setIsAuthenticated(true);
            closeAll();
          }}
        />}
        {showRegister && <RegisterModal open onClose={closeAll} onSwitchToLogin={openLogin} />}
        {showOtp && <OtpModal open onClose={closeAll} onSwitchToLogin={openLogin} onSwitchToResetPassword={openResetPassword} />}
        {showResetPassword && <ResetPasswordModal open onClose={closeAll} onSwitchToOtp={openOtp} onSwitchToRegister={openRegister} />}

        <Toolbar disableGutters sx={{ position: 'relative', display: 'flex', justifyContent: 'space-between' }}>
          {/* Mobile Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' }, justifyContent: 'flex-start' }}>
            <IconButton
              size="large"
              aria-label="menu"
              onClick={handleOpenNavMenu}
              sx={{ color: isDarkMode ? '#e4e6eb' : '#1E1E1E' }}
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
              sx={{
                display: { xs: 'block', md: 'none' },
                '& .MuiPaper-root': {
                  bgcolor: isDarkMode ? '#242526' : '#fff',
                  color: isDarkMode ? '#e4e6eb' : '#1E1E1E'
                }
              }}
            >
              {pages.map((page) => (
                <MenuItem key={page.label} onClick={() => handleNavigation(page)} sx={{
                  '&:hover': { backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'transparent' },
                  '& .MuiTouchRipple-root': { color: '#147DFF' },
                }}>
                  <Typography sx={{
                    textAlign: 'center',
                    color: isDarkMode ? '#e4e6eb' : '#1E1E1E',
                    fontWeight: 500,
                    fontSize: '15px',
                    '&:hover': {
                      backgroundColor: 'transparent',
                      color: '#147DFF',
                      transition: 'color 0.3s ease'
                    }
                  }}>{page.label}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Desktop Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-start' }}>
            {pages.map((page) => (
              <Button
                key={page.label}
                onClick={() => handleNavigation(page)}
                sx={{
                  my: 2,
                  mx: { md: '1px', lg: '10px' },
                  color: isDarkMode ? '#e4e6eb' : '#1E1E1E',
                  textTransform: 'capitalize',
                  fontWeight: 600,
                  '&:hover': {
                    backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                    color: '#147DFF',
                    transition: 'color 0.3s ease'
                  }
                }}
              >
                {page.label}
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
                transition: 'transform 0.3s ease',
                filter: isDarkMode ? 'brightness(0) invert(1)' : 'none',
                '&:hover': {
                  transform: 'scale(1.2)',
                  transformOrigin: 'center',
                  transition: 'transform 0.3s ease',
                  backgroundColor: 'transparent'
                },
              }}
            />
          </IconButton>

          {/* Right Side */}
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
            {isAuthenticated ? (
              <>
                <NotificationIcon />
                <Tooltip title="Open settings">
                  <IconButton onClick={handleOpenUserMenu}>
                    <UserAvatar size={50} />
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{
                    mt: '40px',
                    '& .MuiPaper-root': {
                      bgcolor: isDarkMode ? '#242526' : '#fff',
                      color: isDarkMode ? '#e4e6eb' : '#1E1E1E'
                    }
                  }}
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
                    <MenuItem
                      key={setting.label}
                      onClick={() => handleMenuItemClick(setting)}
                      sx={{
                        '&:hover': {
                          bgcolor: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)'
                        }
                      }}
                    >
                      <Typography sx={{
                        textAlign: 'center',
                        fontWeight: 700,
                        color: isDarkMode ? '#e4e6eb' : '#1E1E1E'
                      }}>{setting.label}</Typography>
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

      {/* Currency Converter Modal */}
      <Modal
        aria-labelledby="currency-converter-modal"
        aria-describedby="currency-converter-description"
        open={converterOpen}
        onClose={handleCloseConverter}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            sx: {
              backgroundColor: isDarkMode ? 'rgba(0, 0, 0, 0.7)' : 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(5px)',
            },
          }
        }}
      >
        <Fade in={converterOpen}>
          <Box sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            maxWidth: 500,
            width: '90%',
            bgcolor: isDarkMode ? '#242526' : 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
            outline: 'none',
            color: isDarkMode ? '#e4e6eb' : 'inherit'
          }}>
            <IconButton
              aria-label="close"
              onClick={handleCloseConverter}
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
                color: isDarkMode ? '#e4e6eb' : theme.palette.grey[500],
                '&:hover': {
                  color: '#147DFF',
                  backgroundColor: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)',
                },
              }}
            >
              <CloseIcon />
            </IconButton>
            <CurrencyConverter />
          </Box>
        </Fade>
      </Modal>
    </AppBar>
  );
}

export default ResponsiveAppBar;  