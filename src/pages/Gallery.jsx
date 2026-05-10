import React from 'react';
import {
  Box, Grid, Card, CardContent, CardMedia, Typography, Chip, Button
} from '@mui/material';
import DiamondIcon from '@mui/icons-material/Diamond';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { salonData } from '../data/salonData';

const { gallery, offers } = salonData;

export default function Gallery() {
  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1400, mx: 'auto' }}>
      {/* Offers Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <DiamondIcon sx={{ color: '#C89B6D', fontSize: 16 }} />
          <Typography variant="overline" sx={{ color: '#C89B6D', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
            EXCLUSIVE DEALS
          </Typography>
        </Box>
        <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300, mb: 3 }}>
          Luxury Offers
        </Typography>

        <Grid container spacing={3}>
          {offers.map((offer) => (
            <Grid item xs={12} md={6} key={offer.title}>
              <Card sx={{
                position: 'relative', overflow: 'hidden',
                background: 'transparent',
                '&:hover img': { transform: 'scale(1.04)' },
              }}>
                <Box sx={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                  <CardMedia
                    component="img"
                    height="220"
                    image={offer.image}
                    alt={offer.title}
                    sx={{ transition: 'transform 0.4s ease' }}
                  />
                  <Box sx={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 100%)',
                    display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 3,
                  }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                      <Typography variant="h4" sx={{ color: '#F0EAE1', fontWeight: 300 }}>{offer.title}</Typography>
                      <Box sx={{
                        background: 'linear-gradient(135deg, #C89B6D, #A07840)',
                        px: 2, py: 0.75, borderRadius: '20px',
                        boxShadow: '0 4px 20px rgba(200,155,109,0.4)',
                      }}>
                        <Typography variant="body2" sx={{ color: '#1F1F1F', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.05em' }}>
                          {offer.discount}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body2" sx={{ color: '#A89880', mb: 1.5, fontSize: '0.82rem' }}>{offer.description}</Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" sx={{ color: '#666' }}>
                        Valid till: {new Date(offer.validTill).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </Typography>
                      <Button variant="contained" size="small" startIcon={<LocalOfferIcon sx={{ fontSize: 14 }} />} sx={{ fontSize: '0.65rem', py: 0.75 }}>
                        Claim Offer
                      </Button>
                    </Box>
                  </Box>
                </Box>
              </Card>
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
        <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300, mb: 3 }}>
          Studio Gallery
        </Typography>

        <Grid container spacing={2}>
          {gallery.map((item, i) => (
            <Grid item xs={12} sm={6} md={4} key={item.title}>
              <Box sx={{
                position: 'relative', overflow: 'hidden',
                borderRadius: '8px',
                aspectRatio: i === 0 ? '16/9' : '4/3',
                cursor: 'pointer',
                '&:hover img': { transform: 'scale(1.06)' },
                '&:hover .overlay': { opacity: 1 },
              }}>
                <Box
                  component="img"
                  src={item.image}
                  alt={item.title}
                  sx={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                  }}
                />
                <Box className="overlay" sx={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(transparent 40%, rgba(0,0,0,0.8) 100%)',
                  opacity: 0, transition: 'opacity 0.3s',
                  display: 'flex', flexDirection: 'column',
                  justifyContent: 'flex-end', p: 2,
                }}>
                  <Typography variant="body2" sx={{ color: '#F0EAE1', fontWeight: 600, fontSize: '0.88rem' }}>
                    {item.title}
                  </Typography>
                  <Box sx={{
                    width: 30, height: 1.5,
                    background: '#C89B6D',
                    mt: 0.5,
                  }} />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
