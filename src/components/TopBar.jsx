import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Box, Avatar,
  Badge, InputBase, Chip, Drawer, Divider, Stack, Button,
  Paper, List, ListItem, ListItemIcon, ListItemText, Menu,
  MenuItem, Fade, Slide, Zoom
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import { useNavigate } from 'react-router-dom';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import HistoryIcon from '@mui/icons-material/History';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EventNoteIcon from '@mui/icons-material/EventNote';
import LogoutIcon from '@mui/icons-material/Logout';
import DiamondIcon from '@mui/icons-material/Diamond';
import StarIcon from '@mui/icons-material/Star';
import { salonData } from '../data/salonData';

export default function TopBar({ onMenuClick, activeMenu }) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);
  const navigate = useNavigate();

  // Mock user data (you can replace with actual user data)
  const userData = {
    name: "Kunal Dhilpe",
    email: "kunaldhilpe123@gmail.com",
    phone: "+91 9082868493",
    memberSince: "January 2024",
    loyaltyPoints: 2850,
    upcomingAppointments: [
      { id: 1, service: "Luxury Gel Nails", date: "May 15, 2026", time: "2:00 PM", status: "Confirmed", stylist: "Nikita Roy" },
      { id: 2, service: "Hair Spa Therapy", date: "May 18, 2026", time: "11:30 AM", status: "Pending", stylist: "Priya Sharma" }
    ],
    recentServices: [
      { id: 1, name: "HD Bridal Makeup", date: "Mar 10, 2026", price: 18000 },
      { id: 2, name: "Keratin Treatment", date: "Feb 5, 2026", price: 7500 },
      { id: 3, name: "Chrome Nail Art", date: "Jan 20, 2026", price: 2800 }
    ],
    favorites: [
      { id: 1, name: "Gold Facial Therapy", category: "Beauty Parlour", price: 3500 },
      { id: 2, name: "Global Hair Color", category: "Hair Studio", price: 6500 }
    ]
  };

  const handleAvatarClick = () => {
    setProfileDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setProfileDrawerOpen(false);
  };

  const profileContent = (
    <Box sx={{ height: '100%', overflow: 'auto' }}>
      {/* Header with Cover Image */}
      <Box sx={{ position: 'relative' }}>
        <Box
          sx={{
            height: 120,
            background: 'linear-gradient(135deg, #C89B6D 0%, #8B6914 100%)',
            position: 'relative'
          }}
        />
        <IconButton
          onClick={handleCloseDrawer}
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            bgcolor: 'rgba(0,0,0,0.5)',
            color: 'white',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.7)', transform: 'rotate(90deg)' },
            transition: 'all 0.3s ease-in-out',
            zIndex: 1
          }}
        >
          <CloseIcon />
        </IconButton>
        <Avatar
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
          sx={{
            width: 100,
            height: 100,
            position: 'absolute',
            bottom: -50,
            left: 30,
            border: '4px solid #0f0f0f',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}
        />
      </Box>

      <Box sx={{ p: 3, pt: 6, mt: 2 }}>
        {/* User Info */}
        <Fade in timeout={600}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h5" sx={{ color: '#F0EAE1', fontWeight: 400, mb: 0.5 }}>
              {userData.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Chip
                label={`${userData.loyaltyPoints} Loyalty Points`}
                size="small"
                icon={<DiamondIcon sx={{ fontSize: 14 }} />}
                sx={{ bgcolor: '#C89B6D20', color: '#C89B6D', border: '1px solid #C89B6D40' }}
              />
              <Chip
                label="Premium Member"
                size="small"
                icon={<StarIcon sx={{ fontSize: 14 }} />}
                sx={{ bgcolor: '#C89B6D', color: '#000' }}
              />
            </Box>
            <Stack spacing={1} sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <EmailIcon sx={{ color: '#C89B6D', fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: '#aaa' }}>{userData.email}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <PhoneIcon sx={{ color: '#C89B6D', fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: '#aaa' }}>{userData.phone}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <EventNoteIcon sx={{ color: '#C89B6D', fontSize: 18 }} />
                <Typography variant="body2" sx={{ color: '#aaa' }}>Member since {userData.memberSince}</Typography>
              </Box>
            </Stack>
          </Box>
        </Fade>

      </Box>
    </Box>
  );

  return (
    <>
      <AppBar position="static" elevation={0}>
        <Toolbar sx={{ gap: 2, px: { xs: 2, md: 3 } }}>
          <IconButton
            color="inherit"
            onClick={onMenuClick}
            sx={{ display: { md: 'none' }, color: '#C89B6D' }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <WbSunnyIcon sx={{ color: '#C89B6D', fontSize: 18 }} />
            <Typography variant="body2" sx={{ color: '#C89B6D', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.1rem' }}>
              {activeMenu}
            </Typography>
          </Box>

          <Box sx={{ flex: 1 }} />

          <Avatar
            onClick={handleAvatarClick}
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
            sx={{
              width: 34, height: 34,
              border: '2px solid rgba(200,155,109,0.4)',
              cursor: 'pointer',
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                transform: 'scale(1.1)',
                borderColor: '#C89B6D'
              }
            }}
          />
        </Toolbar>
      </AppBar>

      {/* Profile Drawer */}
      <Drawer
        anchor="right"
        open={profileDrawerOpen}
        onClose={handleCloseDrawer}
        PaperProps={{
          sx: {
            width: { xs: '100%', sm: '80%', md: '50%', lg: '40%' },
            bgcolor: '#0f0f0f',
            color: '#F0EAE1',
            overflow: 'hidden'
          }
        }}
        SlideProps={{
          timeout: 500,
          direction: 'left'
        }}
      >
        {profileContent}
      </Drawer>
    </>
  );
}