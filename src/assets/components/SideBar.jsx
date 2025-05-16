import {
  Home,
  Search,
  Notifications,
  Message,
  PersonAdd,
  AddBox,
  Groups,
  Menu,
} from '@mui/icons-material';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider,
} from '@mui/material';
import avatarHazem from '../../assets/hazem.jpg';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  { label: 'Home', icon: <Home />, path: '/feed' },
  { label: 'Search', icon: <Search />, path: '/search' },
  { label: 'Notification', icon: <Notifications />, path: '/notifications' },
  { label: 'Messages', icon: <Message />, path: '/messages' },
  { label: 'Friend Requests', icon: <PersonAdd />, path: '/friends' },
  { label: 'Post', icon: <AddBox />, path: '/post' },
  { label: 'Groups', icon: <Groups />, path: '/groups' },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box
      sx={{
        width: 250,
        height: '50vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRight: '1px solid #e0e0e0',
        bgcolor: 'background.paper',
      }}
    >
      <Box>
        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
          {menuItems.map(({ label, icon, path }) => (
            <ListItem key={label} disablePadding>
              <ListItemButton
                selected={location.pathname === path}
                onClick={() => navigate(path)}
              >
                <ListItemIcon>{icon}</ListItemIcon>
                <ListItemText primary={label} />
              </ListItemButton>
            </ListItem>
          ))}

          {/* Profile Button */}
          <ListItem disablePadding>
            <ListItemButton
              selected={location.pathname === '/profile'}
              onClick={() => navigate('/profile')}
            >
              <ListItemIcon>
                <Avatar
                  alt="Profile"
                  src={avatarHazem}
                  sx={{ width: 24, height: 24 }}
                />
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>

      <Box>
        <Divider />
        <List>
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <Menu />
              </ListItemIcon>
              <ListItemText primary="More" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Box>
  );
}

export default Sidebar;
