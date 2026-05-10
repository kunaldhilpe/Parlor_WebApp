import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Avatar,
  TextField, Button, Divider
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import DiamondIcon from '@mui/icons-material/Diamond';
import { salonData } from '../data/salonData';

const { contactUs, salonBrand } = salonData;

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    console.log(form);
    if (form.name && form.email) setSubmitted(true);

  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1400, mx: 'auto' }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <DiamondIcon sx={{ color: '#C89B6D', fontSize: 16 }} />
          <Typography variant="overline" sx={{ color: '#C89B6D', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
            CONNECT WITH US
          </Typography>
        </Box>
        <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300 }}>{contactUs.title}</Typography>
        <Typography variant="body2" sx={{ color: '#666', mt: 0.5 }}>{contactUs.subtitle}</Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Contact Info */}
        <Grid item xs={12} md={5}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {/* Info Cards */}
            {/* Info Cards */}
            {[
              {
                icon: <PhoneIcon sx={{ fontSize: 18 }} />,
                label: 'Phone',
                value: salonBrand.contact.phone,
                action: () => window.open(`tel:${salonBrand.contact.phone}`),
              },
              {
                icon: <EmailIcon sx={{ fontSize: 18 }} />,
                label: 'Email',
                value: salonBrand.contact.email,
                action: () => window.open(`mailto:${salonBrand.contact.email}`),
              },
              {
                icon: <LocationOnIcon sx={{ fontSize: 18 }} />,
                label: 'Address',
                value: `${salonBrand.contact.address.street}, ${salonBrand.contact.address.city}, ${salonBrand.contact.address.state} ${salonBrand.contact.address.postalCode}`,
                action: () =>
                  window.open(
                    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${salonBrand.contact.address.street}, ${salonBrand.contact.address.city}`
                    )}`,
                    '_blank'
                  ),
              },
            ].map(item => (
              <Card
                key={item.label}
                onClick={item.action}
                sx={{
                  cursor: 'pointer',
                  transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent sx={{ p: 2, display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Box
                    sx={{
                      p: 1,
                      borderRadius: '8px',
                      background: 'rgba(200,155,109,0.1)',
                      color: '#C89B6D',
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Box>
                    <Typography
                      variant="caption"
                      sx={{ color: '#555', letterSpacing: '0.1em' }}
                    >
                      {item.label}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: '#F0EAE1',
                        fontFamily: "'Jost', sans-serif",
                      }}
                    >
                      {item.value}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            ))}

            {/* Working Hours */}
            <Card>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mb: 1.5 }}>
                  <AccessTimeIcon sx={{ color: '#C89B6D', fontSize: 18 }} />
                  <Typography variant="caption" sx={{ color: '#C89B6D', letterSpacing: '0.15em' }}>WORKING HOURS</Typography>
                </Box>
                {[
                  { day: 'Monday – Friday', hours: contactUs.workingHours.mondayToFriday },
                  { day: 'Saturday', hours: contactUs.workingHours.saturday },
                  { day: 'Sunday', hours: contactUs.workingHours.sunday },
                ].map(wh => (
                  <Box key={wh.day} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.75 }}>
                    <Typography variant="caption" sx={{ color: '#888' }}>{wh.day}</Typography>
                    <Typography variant="caption" sx={{ color: '#C89B6D', fontWeight: 600 }}>{wh.hours}</Typography>
                  </Box>
                ))}
              </CardContent>
            </Card>

            {/* Social Links */}
            {/* Social Links */}
            <Card>
              <CardContent sx={{ p: 2.5 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: '#555',
                    letterSpacing: '0.15em',
                    display: 'block',
                    mb: 1.5,
                  }}
                >
                  FOLLOW US
                </Typography>

                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  {[
                    {
                      icon: <InstagramIcon />,
                      color: '#E1306C',
                      link: 'https://instagram.com/kunaldhilpe12/',
                    },
                    
                  ].map((s, i) => (
                    <Box
                      key={i}
                      onClick={() => window.open(s.link, '_blank')}
                      sx={{
                        p: 1,
                        borderRadius: '8px',
                        background: `${s.color}15`,
                        color: s.color,
                        cursor: 'pointer',
                        border: `1px solid ${s.color}30`,
                        transition: 'all 0.25s ease',

                        '&:hover': {
                          background: `${s.color}25`,
                          transform: 'translateY(-4px) scale(1.05)',
                          boxShadow: `0 8px 20px ${s.color}30`,
                        },
                      }}
                    >
                      {s.icon}
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Grid>

        {/* Contact Form */}
        <Grid item xs={12} md={7}>
          <Card sx={{ height: 'fit-content' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#C89B6D', mb: 0.5, fontSize: '0.75rem' }}>SEND A MESSAGE</Typography>
              <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 3, fontWeight: 300 }}>Book an Appointment</Typography>

              {submitted ? (
                <Box sx={{
                  textAlign: 'center', py: 6,
                  border: '1px solid rgba(200,155,109,0.2)',
                  borderRadius: '12px',
                  background: 'rgba(200,155,109,0.04)',
                }}>
                  <DiamondIcon sx={{ color: '#C89B6D', fontSize: 48, mb: 2 }} />
                  <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 1, fontWeight: 300 }}>Thank you, {form.name}!</Typography>
                  <Typography variant="body2" sx={{ color: '#666' }}>Our team will reach out within 24 hours.</Typography>
                  <Button variant="outlined" sx={{ mt: 3 }} onClick={() => setSubmitted(false)}>Send Another</Button>
                </Box>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Full Name" size="small" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField fullWidth label="Phone Number" size="small" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                    </Grid>
                  </Grid>
                  {/* <TextField fullWidth label="Email Address" size="small" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /> */}
                  <TextField fullWidth label="Service Interest" size="small" placeholder="e.g. Bridal Makeup, Hair Spa..." value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} />
                  <TextField fullWidth label="Message" multiline rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your requirements, preferred date, and any special requests..." />

                  <Box sx={{
                    p: 2, borderRadius: '8px',
                    background: 'rgba(200,155,109,0.05)',
                    border: '1px solid rgba(200,155,109,0.1)',
                  }}>
                    <Typography variant="caption" sx={{ color: '#666' }}>
                      ✦ We typically respond within 2 hours during working hours. For immediate assistance, call us at {salonBrand.contact.phone}
                    </Typography>
                  </Box>

                  <Button variant="contained" size="large" fullWidth onClick={handleSubmit} sx={{ py: 1.5, fontSize: '0.8rem' }}>
                    Send Message & Book Consultation
                  </Button>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
