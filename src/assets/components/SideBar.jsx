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
  import avatarHazem from 'D:\\eng\\Project\\react\\Feed\\src\\assets\\hazem.jpg'
  
  const menuItems = [
    { label: 'Home', icon: <Home />, active: true },
    { label: 'Search', icon: <Search /> },
    { label: 'Notification', icon: <Notifications /> },
    { label: 'Messages', icon: <Message /> },
    { label: 'Friend Requests', icon: <PersonAdd /> },
    { label: 'Post', icon: <AddBox /> },
    { label: 'Groups', icon: <Groups /> },
  ];
  
  function Sidebar () {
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
        {menuItems.map(({ label, icon, active }) => (
            <ListItem key={label} disablePadding>
            <ListItemButton selected={active}>
                <ListItemIcon>{icon}</ListItemIcon>
                <ListItemText primary={label} />
            </ListItemButton>
            </ListItem>
        ))}

        <ListItem disablePadding>
            <ListItemButton>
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
  };
  
  export default Sidebar;
  