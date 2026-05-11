import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, CardMedia, Typography, Chip, Button,
  Drawer, IconButton, useMediaQuery, Divider, Avatar, Paper, Zoom,
  Badge, Stack, Rating, List, ListItem, ListItemText, ListItemAvatar,
  LinearProgress, Fab
} from '@mui/material';
import DiamondIcon from '@mui/icons-material/Diamond';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import CloseIcon from '@mui/icons-material/Close';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ShareIcon from '@mui/icons-material/Share';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import StarIcon from '@mui/icons-material/Star';
import PersonIcon from '@mui/icons-material/Person';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import WebIcon from '@mui/icons-material/Web';
import SpaIcon from '@mui/icons-material/Spa';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import BrushIcon from '@mui/icons-material/Brush';
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural';
import { salonData } from '../data/salonData';

const { gallery, offers, topStylists, serviceCategories, salonBrand } = salonData;

// Enhance gallery items with additional metadata from service categories
const enhancedGallery = gallery.map((item, index) => {
  // Find relevant service category based on title keywords
  let category = serviceCategories.find(cat => 
    item.title.toLowerCase().includes(cat.category.toLowerCase().split(' ')[0]) ||
    cat.services.some(service => item.title.toLowerCase().includes(service.name.toLowerCase()))
  ) || serviceCategories[0];
  
  // Find a relevant stylist
  let stylist = topStylists[index % topStylists.length];
  
  // Find a relevant service
  let service = category.services[index % category.services.length];
  
  // Get icon based on category
  const getIcon = () => {
    if (category.category.includes('Hair')) return <ContentCutIcon />;
    if (category.category.includes('Nail')) return <BrushIcon />;
    if (category.category.includes('Makeup')) return <FaceRetouchingNaturalIcon />;
    return <SpaIcon />;
  };
  
  return {
    ...item,
    description: [
      "Experience luxury hair styling in our state-of-the-art studio with premium products and expert stylists. Our hair specialists use top brands like Kerastase, Olaplex, and L'Oreal Professionnel.",
      "Indulge in our premium nail art lounge featuring the latest designs, gel extensions, and chrome finishes. We use only high-quality, long-lasting products.",
      "Transform your look with our celebrity makeup artists using high-end brands like Huda Beauty, MAC, Charlotte Tilbury, and NARS.",
      "Relax in our luxurious reception area with complimentary champagne, refreshments, and a personalized consultation.",
      "Rejuvenate your skin with our signature facial treatments using organic, chemical-free products and advanced techniques.",
      "Get the royal treatment in our VIP bridal suite with personalized service, exclusive products, and a dedicated stylist team."
    ][index % 6],
    longDescription: [
      "Our hair studio features professional-grade equipment and products. We offer personalized consultations to understand your hair goals and recommend the best treatments. From precision cuts to transformative color services, every detail is carefully executed.",
      "The nail art lounge is designed for ultimate relaxation with ergonomic chairs and premium lighting. Our nail artists are trained in international techniques and stay updated with the latest trends. We offer gel, acrylic, dip powder, and natural nail services.",
      "Our makeup studio is equipped with professional lighting and a wide range of high-end products. Each makeup application is customized to enhance your natural features, using techniques that ensure long-lasting, photo-ready results.",
      "The reception area welcomes you with soothing music, aromatic candles, and comfortable seating. Enjoy complimentary beverages while our consultants understand your needs and create a personalized service plan.",
      "Our skin care therapy room offers a tranquil environment for deep relaxation. Using advanced machines and organic products, we provide treatments that address specific skin concerns like aging, acne, pigmentation, and dullness.",
      "The VIP bridal suite is a private, spacious room designed for bridal parties. It includes a private changing area, refreshment bar, and dedicated stylist team to ensure a stress-free, pampering experience on your special day."
    ][index % 6],
    services: category.services.map(s => s.name).slice(0, 3),
    allServices: category.services,
    likes: Math.floor(Math.random() * 300) + 100,
    views: Math.floor(Math.random() * 5000) + 1000,
    stylist: stylist,
    service: service,
    price: service?.price || Math.floor(Math.random() * 5000) + 1000,
    duration: service?.duration || "60 mins",
    rating: service?.rating || 4.8,
    category: category.category,
    categoryIcon: getIcon(),
    availableTimeSlots: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"],
    similarServices: category.services.filter((_, i) => i !== index % category.services.length).slice(0, 2)
  };
});

// Side Drawer Component
function SideDrawer({ open, onClose, image }) {
  const isMobile = useMediaQuery('(max-width:768px)');
  const [liked, setLiked] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);

  if (!image) return null;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: { xs: '100%', sm: 500, md: 600 },
          bgcolor: '#0a0a0a',
          color: '#F0EAE1',
          overflowX: 'hidden'
        }
      }}
    >
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Box sx={{
          p: 2,
          borderBottom: '1px solid #333',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          bgcolor: '#0f0f0f'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {image.categoryIcon}
            <Typography variant="subtitle2" sx={{ color: '#C89B6D' }}>
              {image.category}
            </Typography>
          </Box>
          <IconButton onClick={onClose} sx={{ color: '#F0EAE1' }}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* Scrollable Content */}
        <Box sx={{ flex: 1, overflowY: 'auto', p: 3 }}>
          {/* Main Image */}
          <Zoom in={open} timeout={300}>
            <Box
              component="img"
              src={image.image}
              alt={image.title}
              sx={{
                width: '100%',
                borderRadius: '12px',
                mb: 3,
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
              }}
            />
          </Zoom>

          {/* Title and Actions */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 300, color: '#F0EAE1' }}>
              {image.title}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton 
                onClick={() => setLiked(!liked)} 
                sx={{ color: liked ? '#ff4444' : '#A89880' }}
              >
                <FavoriteIcon />
              </IconButton>
              <IconButton sx={{ color: '#A89880' }}>
                <ShareIcon />
              </IconButton>
            </Box>
          </Box>

          {/* Stats */}
          <Stack direction="row" spacing={2} sx={{ mb: 3, pb: 2, borderBottom: '1px solid #222' }}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#C89B6D' }}>{image.likes}</Typography>
              <Typography variant="caption" sx={{ color: '#A89880' }}>Likes</Typography>
            </Box>
            <Divider orientation="vertical" flexItem sx={{ bgcolor: '#333' }} />
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#C89B6D' }}>{image.views}</Typography>
              <Typography variant="caption" sx={{ color: '#A89880' }}>Views</Typography>
            </Box>
            <Divider orientation="vertical" flexItem sx={{ bgcolor: '#333' }} />
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#C89B6D' }}>{image.rating}</Typography>
              <Typography variant="caption" sx={{ color: '#A89880' }}>Rating</Typography>
            </Box>
          </Stack>

          {/* Description */}
          <Typography variant="body2" sx={{ color: '#A89880', mb: 3, lineHeight: 1.6 }}>
            {image.longDescription}
          </Typography>

          {/* Service Details Card */}
          <Paper elevation={0} sx={{ bgcolor: '#1a1a1a', p: 2.5, borderRadius: '12px', mb: 3 }}>
            <Typography variant="subtitle1" sx={{ color: '#C89B6D', mb: 2, fontWeight: 600 }}>
              Service Details
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <AccessTimeIcon sx={{ fontSize: 18, color: '#C89B6D' }} />
                  <Typography variant="body2" sx={{ color: '#F0EAE1' }}>
                    Duration: {image.duration}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <StarIcon sx={{ fontSize: 18, color: '#C89B6D' }} />
                  <Typography variant="body2" sx={{ color: '#F0EAE1' }}>
                    Rating: {image.rating}/5.0
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <PersonIcon sx={{ fontSize: 18, color: '#C89B6D' }} />
                  <Typography variant="body2" sx={{ color: '#F0EAE1' }}>
                    Specialist: {image.stylist?.name}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>

          {/* Price and Booking */}
          <Paper elevation={0} sx={{ bgcolor: 'linear-gradient(135deg, #1f1f1f, #2a2a2a)', p: 2.5, borderRadius: '12px', mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="body2" sx={{ color: '#A89880', textDecoration: 'line-through' }}>
                  ₹{Math.round(image.price * 1.2)}
                </Typography>
                <Typography variant="h4" sx={{ color: '#C89B6D', fontWeight: 600 }}>
                  ₹{image.price}
                </Typography>
                <Typography variant="caption" sx={{ color: '#A89880' }}>Including all taxes</Typography>
              </Box>
              <Button 
                variant="contained" 
                startIcon={<CalendarTodayIcon />}
                sx={{ 
                  bgcolor: '#C89B6D',
                  '&:hover': { bgcolor: '#D4A87A' },
                  color: '#1F1F1F'
                }}
              >
                Book Now
              </Button>
            </Box>
          </Paper>

          {/* Time Slots */}
          <Typography variant="subtitle1" sx={{ color: '#F0EAE1', mb: 1.5 }}>
            Available Time Slots
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
            {image.availableTimeSlots.map(slot => (
              <Chip
                key={slot}
                label={slot}
                onClick={() => setSelectedTimeSlot(slot)}
                sx={{
                  bgcolor: selectedTimeSlot === slot ? '#C89B6D' : '#1a1a1a',
                  color: selectedTimeSlot === slot ? '#1F1F1F' : '#A89880',
                  border: `1px solid ${selectedTimeSlot === slot ? '#C89B6D' : '#333'}`,
                  '&:hover': { bgcolor: '#C89B6D', color: '#1F1F1F' }
                }}
              />
            ))}
          </Box>

          {/* Stylist Info */}
          {image.stylist && (
            <Paper elevation={0} sx={{ bgcolor: '#1a1a1a', p: 2.5, borderRadius: '12px', mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar 
                  src={image.stylist.image} 
                  sx={{ width: 56, height: 56, border: `2px solid #C89B6D` }}
                />
                <Box>
                  <Typography variant="h6" sx={{ color: '#F0EAE1' }}>{image.stylist.name}</Typography>
                  <Typography variant="caption" sx={{ color: '#A89880' }}>{image.stylist.role}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Chip 
                  label={`${image.stylist.experience} Experience`} 
                  size="small" 
                  sx={{ bgcolor: '#2a2a2a', color: '#A89880' }}
                />
                <Chip 
                  label={`${image.stylist.clients}+ Clients`} 
                  size="small" 
                  sx={{ bgcolor: '#2a2a2a', color: '#A89880' }}
                />
                <Chip 
                  label={image.stylist.specialization} 
                  size="small" 
                  sx={{ bgcolor: '#2a2a2a', color: '#A89880' }}
                />
              </Box>
            </Paper>
          )}

          {/* Services Tags */}
          <Typography variant="subtitle1" sx={{ color: '#F0EAE1', mb: 1.5 }}>
            Popular Services
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
            {image.services.map(service => (
              <Chip 
                key={service}
                label={service}
                sx={{ 
                  bgcolor: '#1a1a1a', 
                  color: '#C89B6D',
                  border: '1px solid #C89B6D',
                  '&:hover': { bgcolor: '#C89B6D', color: '#1F1F1F' }
                }}
              />
            ))}
          </Box>

          {/* Similar Services */}
          {image.similarServices?.length > 0 && (
            <>
              <Typography variant="subtitle1" sx={{ color: '#F0EAE1', mb: 1.5 }}>
                You Might Also Like
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3 }}>
                {image.similarServices.map(service => (
                  <Paper 
                    key={service.id}
                    elevation={0}
                    sx={{ 
                      bgcolor: '#1a1a1a', 
                      p: 1.5, 
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      '&:hover': { bgcolor: '#2a2a2a' }
                    }}
                  >
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{service.name}</Typography>
                      <Typography variant="caption" sx={{ color: '#A89880' }}>₹{service.price} • {service.duration}</Typography>
                    </Box>
                    <Button size="small" sx={{ color: '#C89B6D' }}>View</Button>
                  </Paper>
                ))}
              </Box>
            </>
          )}

          {/* Salon Contact Info */}
          <Paper elevation={0} sx={{ bgcolor: '#1a1a1a', p: 2.5, borderRadius: '12px' }}>
            <Typography variant="subtitle1" sx={{ color: '#C89B6D', mb: 1.5 }}>
              Visit Us
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <LocationOnIcon sx={{ fontSize: 16, color: '#C89B6D' }} />
              <Typography variant="caption" sx={{ color: '#A89880' }}>
                {salonBrand.contact.address.street}, {salonBrand.contact.address.city}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <PhoneIcon sx={{ fontSize: 16, color: '#C89B6D' }} />
              <Typography variant="caption" sx={{ color: '#A89880' }}>{salonBrand.contact.phone}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <EmailIcon sx={{ fontSize: 16, color: '#C89B6D' }} />
              <Typography variant="caption" sx={{ color: '#A89880' }}>{salonBrand.contact.email}</Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <IconButton size="small" sx={{ color: '#C89B6D' }} component="a" href={salonBrand.contact.instagram} target="_blank">
                <InstagramIcon fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: '#C89B6D' }} component="a" href={salonBrand.contact.facebook} target="_blank">
                <FacebookIcon fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: '#C89B6D' }} component="a" href={salonBrand.contact.website} target="_blank">
                <WebIcon fontSize="small" />
              </IconButton>
            </Box>
          </Paper>
        </Box>

        {/* Bottom Fixed Button */}
        <Box sx={{
          p: 2,
          borderTop: '1px solid #333',
          bgcolor: '#0f0f0f'
        }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<CalendarTodayIcon />}
            sx={{
              bgcolor: '#C89B6D',
              '&:hover': { bgcolor: '#D4A87A' },
              color: '#1F1F1F',
              py: 1.5,
              fontWeight: 600
            }}
          >
            Book This Service - ₹{image.price}
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}

export default function Gallery() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [likedOffers, setLikedOffers] = useState([]);
  const isMobile = useMediaQuery('(max-width:768px)');

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setTimeout(() => setSelectedImage(null), 300);
  };

  const handleOfferLike = (offerTitle) => {
    setLikedOffers(prev => 
      prev.includes(offerTitle) 
        ? prev.filter(title => title !== offerTitle)
        : [...prev, offerTitle]
    );
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1400, mx: 'auto' }}>
      {/* Offers Section */}
      <Box sx={{ mb: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <DiamondIcon sx={{ color: '#C89B6D', fontSize: 16 }} />
          <Typography variant="overline" sx={{ color: '#C89B6D', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
            EXCLUSIVE DEALS
          </Typography>
        </Box>
        <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300, mb: 3, fontSize: { xs: '1.8rem', md: '2.5rem' } }}>
          Luxury Offers
        </Typography>

        <Grid container spacing={3}>
          {offers.map((offer) => (
            <Grid item xs={12} md={6} key={offer.title}>
              <Zoom in timeout={300}>
                <Card sx={{
                  position: 'relative', overflow: 'hidden',
                  background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
                  borderRadius: '16px',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' },
                  '&:hover img': { transform: 'scale(1.08)' },
                }}>
                  <Box sx={{ position: 'relative', height: { xs: 240, md: 280 }, overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      height="280"
                      image={offer.image}
                      alt={offer.title}
                      sx={{ transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }}
                    />
                    <Box sx={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 100%)',
                      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 3,
                    }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                        <Typography variant="h4" sx={{ color: '#F0EAE1', fontWeight: 300, fontSize: { xs: '1.3rem', md: '1.8rem' } }}>
                          {offer.title}
                        </Typography>
                        <Badge badgeContent={likedOffers.includes(offer.title) ? '❤️' : '♡'}>
                          <IconButton 
                            onClick={() => handleOfferLike(offer.title)}
                            sx={{ color: likedOffers.includes(offer.title) ? '#ff4444' : 'white' }}
                          >
                            <FavoriteIcon fontSize="small" />
                          </IconButton>
                        </Badge>
                      </Box>
                      <Typography variant="body2" sx={{ color: '#A89880', mb: 1.5, fontSize: '0.85rem' }}>
                        {offer.description}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="caption" sx={{ color: '#999' }}>
                          Valid till: {new Date(offer.validTill).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </Typography>
                        <Button 
                          variant="contained" 
                          size="small" 
                          startIcon={<LocalOfferIcon sx={{ fontSize: 14 }} />} 
                          sx={{ 
                            fontSize: '0.7rem', 
                            py: 0.75,
                            bgcolor: '#C89B6D',
                            '&:hover': { bgcolor: '#D4A87A', transform: 'scale(1.05)' },
                            transition: 'transform 0.2s'
                          }}
                        >
                          Claim Offer
                        </Button>
                      </Box>
                    </Box>
                    
                    {/* Discount Badge */}
                    <Box sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      background: 'linear-gradient(135deg, #ff6b6b, #ff4444)',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: '20px',
                      animation: 'pulse 2s infinite',
                      '@keyframes pulse': {
                        '0%': { transform: 'scale(1)', opacity: 1 },
                        '50%': { transform: 'scale(1.05)', opacity: 0.9 },
                        '100%': { transform: 'scale(1)', opacity: 1 }
                      }
                    }}>
                      <Typography variant="body2" sx={{ color: 'white', fontWeight: 700, fontSize: '0.85rem' }}>
                        {offer.discount}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              </Zoom>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Gallery Section */}
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <DiamondIcon sx={{ color: '#C89B6D', fontSize: 16 }} />
          <Typography variant="overline" sx={{ color: '#C89B6D', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
            INSIDE VELOURA
          </Typography>
        </Box>
        <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300, mb: 3, fontSize: { xs: '1.8rem', md: '2.5rem' } }}>
          Studio Gallery
        </Typography>

        <Grid container spacing={2}>
          {enhancedGallery.map((item, i) => (
            <Grid item xs={12} sm={6} md={4} key={item.title}>
              <Zoom in timeout={300 + (i * 50)}>
                <Box
                  onClick={() => handleImageClick(item)}
                  sx={{
                    position: 'relative', overflow: 'hidden',
                    borderRadius: '12px',
                    aspectRatio: i === 0 ? '16/9' : '4/3',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': { 
                      transform: 'scale(1.02)',
                      boxShadow: '0 12px 24px rgba(0,0,0,0.3)'
                    },
                    '&:hover img': { transform: 'scale(1.08)' },
                    '&:hover .overlay': { opacity: 1 },
                  }}
                >
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.title}
                    sx={{
                      width: '100%', height: '100%', objectFit: 'cover',
                      transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  />
                  <Box className="overlay" sx={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(transparent 40%, rgba(0,0,0,0.9) 100%)',
                    opacity: 0, transition: 'opacity 0.4s',
                    display: 'flex', flexDirection: 'column',
                    justifyContent: 'flex-end', p: 2.5,
                  }}>
                    <Typography variant="body1" sx={{ color: '#F0EAE1', fontWeight: 600, mb: 0.5 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#C89B6D', fontSize: '0.7rem', mb: 1 }}>
                      {item.services?.join(' • ')}
                    </Typography>
                    <Box sx={{
                      width: 40, height: 2,
                      bgcolor: '#C89B6D',
                      transition: 'width 0.3s',
                    }} />
                  </Box>
                  
                  {/* Stats Badge */}
                  <Box sx={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    bgcolor: 'rgba(0,0,0,0.6)',
                    backdropFilter: 'blur(4px)',
                    borderRadius: '20px',
                    px: 1,
                    py: 0.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    zIndex: 1
                  }}>
                    <FavoriteIcon sx={{ fontSize: 12, color: '#ff4444' }} />
                    <Typography variant="caption" sx={{ color: 'white', fontSize: '0.7rem' }}>
                      {item.likes}
                    </Typography>
                  </Box>
                </Box>
              </Zoom>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Side Drawer for Image Details */}
      <SideDrawer
        open={drawerOpen}
        onClose={handleCloseDrawer}
        image={selectedImage}
      />
    </Box>
  );
}