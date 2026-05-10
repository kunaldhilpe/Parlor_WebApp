import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, CardMedia, Typography,
  Chip, Button, Tab, Tabs, Rating, Avatar,
  Dialog, DialogContent, IconButton, Divider, Stack,
  List, ListItem, ListItemText, ListItemAvatar, Paper,
  Drawer, useMediaQuery, useTheme, Badge
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import DiamondIcon from '@mui/icons-material/Diamond';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import PaymentIcon from '@mui/icons-material/Payment';
import StarIcon from '@mui/icons-material/Star';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { salonData } from '../data/salonData';
import { ServiceDetailDrawer } from './ServiceDetailDrawer';

const { serviceCategories, topStylists, customerReviews } = salonData;

// Mock detailed data for each service


function ServiceCard({ service, onViewDetails }) {
  return (
    <Card sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 24px rgba(0,0,0,0.3)'
      }
    }}>
      <Box sx={{ position: 'relative', overflow: 'hidden' }} onClick={() => onViewDetails(service)}>
        <CardMedia
          component="img"
          height="200"
          image={service.image}
          alt={service.name}
          sx={{ objectFit: 'cover', transition: 'transform 0.4s ease', '&:hover': { transform: 'scale(1.05)' } }}
        />

        <Box sx={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
          p: 1.5,
        }}>
          <Rating value={service.rating} precision={0.1} readOnly size="small"
            sx={{ '& .MuiRating-iconFilled': { color: '#C89B6D' } }} />
        </Box>
      </Box>
      <CardContent sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Box>
          <Typography variant="caption" sx={{ color: '#666', letterSpacing: '0.15em', display: 'block', mb: 0.25 }}>
            {service.id}
          </Typography>
          <Typography variant="h5" sx={{ color: '#F0EAE1', fontWeight: 400, fontSize: '1.1rem' }}>
            {service.name}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTimeIcon sx={{ fontSize: 13, color: '#666' }} />
            <Typography variant="caption" sx={{ color: '#888', fontSize: '0.72rem' }}>{service.duration}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <PersonIcon sx={{ fontSize: 13, color: '#666' }} />
            <Typography variant="caption" sx={{ color: '#888', fontSize: '0.72rem' }}>{service.specialist}</Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto' }}>
          <Box>
            <Typography variant="caption" sx={{ color: '#666', fontSize: '0.65rem' }}>Starting from</Typography>
            <Typography variant="h5" sx={{ color: '#C89B6D', fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, lineHeight: 1 }}>
              ₹{service.price.toLocaleString()}
            </Typography>
          </Box>
          <Button
            variant={service.availability ? 'contained' : 'outlined'}
            size="small"
            disabled={!service.availability}
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(service);
            }}
            sx={{ fontSize: '0.65rem', py: 0.75, px: 2 }}
          >
            {service.availability ? 'Book Now' : 'Waitlist'}
          </Button>
        </Box>
        <Typography variant="caption" sx={{ color: '#444', fontSize: '0.7rem' }}>
          {service.bookings.toLocaleString()} bookings
        </Typography>
      </CardContent>
    </Card>
  );
}



export default function Services() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const currentCategory = serviceCategories[activeTab];

  const handleViewDetails = (service) => {
    setSelectedService(service);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedService(null);
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1400, mx: 'auto' }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <DiamondIcon sx={{ color: '#C89B6D', fontSize: 16 }} />
          <Typography variant="overline" sx={{ color: '#C89B6D', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
            OUR OFFERINGS
          </Typography>
        </Box>
        <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300, mb: 0.5 }}>
          Salon Services
        </Typography>
        <Typography variant="body2" sx={{ color: '#666' }}>
          Explore our premium service menu curated for your luxury experience.
        </Typography>
      </Box>

      {/* Category Banner */}
      <Box sx={{
        position: 'relative', borderRadius: '12px', overflow: 'hidden', mb: 3, height: 180,
      }}>
        <Box
          component="img"
          src={currentCategory.banner}
          alt={currentCategory.category}
          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Box sx={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 100%)',
          display: 'flex', alignItems: 'center', p: 4,
        }}>
          <Box>
            <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300 }}>{currentCategory.category}</Typography>
            <Typography variant="body1" sx={{ color: '#A89880' }}>{currentCategory.description}</Typography>
          </Box>
        </Box>
      </Box>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onChange={(e, v) => setActiveTab(v)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          mb: 4,
          '& .MuiTabs-indicator': {
            background: '#C89B6D',
          },
          '& .MuiTab-root': {
            color: '#777',
            '&.Mui-selected': {
              color: '#C89B6D',
            },
          },
        }}
      >
        {serviceCategories.map((cat, i) => (
          <Tab key={cat.category} label={cat.category} value={i} />
        ))}
      </Tabs>
      {/* Services Grid */}
      <Grid container spacing={3}>
        {currentCategory.services.map((service) => (
          <Grid item xs={12} sm={6} lg={3} key={service.id}>
            <ServiceCard service={service} onViewDetails={handleViewDetails} />
          </Grid>
        ))}
      </Grid>

      {/* Service Detail Drawer */}
      <ServiceDetailDrawer
        open={drawerOpen}
        service={selectedService}
        onClose={handleCloseDrawer}
        categoryName={currentCategory.category}
      />
    </Box>
  );
}