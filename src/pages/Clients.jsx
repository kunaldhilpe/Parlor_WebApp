import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Avatar, Chip,
  TextField, Button, InputAdornment, Rating, Divider
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import DiamondIcon from '@mui/icons-material/Diamond';
import AddIcon from '@mui/icons-material/Add';

const clients = [
  { id: 'C001', name: 'Aarohi Mehta', phone: '+91 98765 43210', email: 'aarohi@email.com', visits: 24, spend: 156000, lastVisit: '2026-05-10', tier: 'Diamond', rating: 5 },
  { id: 'C002', name: 'Ishita Sharma', phone: '+91 98765 43211', email: 'ishita@email.com', visits: 18, spend: 89000, lastVisit: '2026-05-08', tier: 'Gold', rating: 4.5 },
  { id: 'C003', name: 'Pooja Jain', phone: '+91 98765 43212', email: 'pooja@email.com', visits: 32, spend: 234000, lastVisit: '2026-05-11', tier: 'Diamond', rating: 5 },
  { id: 'C004', name: 'Meera Gupta', phone: '+91 98765 43213', email: 'meera@email.com', visits: 9, spend: 43000, lastVisit: '2026-05-05', tier: 'Silver', rating: 4 },
  { id: 'C005', name: 'Tara Singh', phone: '+91 98765 43214', email: 'tara@email.com', visits: 15, spend: 78000, lastVisit: '2026-05-09', tier: 'Gold', rating: 4.5 },
  { id: 'C006', name: 'Anushka Verma', phone: '+91 98765 43215', email: 'anushka@email.com', visits: 41, spend: 312000, lastVisit: '2026-05-12', tier: 'Diamond', rating: 5 },
];

const tierColors = {
  Diamond: { bg: 'rgba(0,188,212,0.1)', color: '#00BCD4', border: 'rgba(0,188,212,0.3)' },
  Gold: { bg: 'rgba(200,155,109,0.1)', color: '#C89B6D', border: 'rgba(200,155,109,0.3)' },
  Silver: { bg: 'rgba(160,160,160,0.1)', color: '#aaa', border: 'rgba(160,160,160,0.3)' },
};

export default function Clients() {
  const [search, setSearch] = useState('');
  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1400, mx: 'auto' }}>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <DiamondIcon sx={{ color: '#C89B6D', fontSize: 16 }} />
            <Typography variant="overline" sx={{ color: '#C89B6D', fontSize: '0.7rem', letterSpacing: '0.2em' }}>DIRECTORY</Typography>
          </Box>
          <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300 }}>Client Management</Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />}>Add Client</Button>
      </Box>

      {/* Summary */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Clients', value: '15,420', color: '#C89B6D' },
          { label: 'Premium Members', value: '830', color: '#00BCD4' },
          { label: 'New This Month', value: '532', color: '#4CAF50' },
          { label: 'Loyalty Members', value: '4,870', color: '#FFD700' },
        ].map(s => (
          <Grid item xs={6} sm={3} key={s.label}>
            <Card>
              <CardContent sx={{ p: 2, textAlign: 'center' }}>
                <Typography variant="h4" sx={{ color: s.color, fontWeight: 500 }}>{s.value}</Typography>
                <Typography variant="caption" sx={{ color: '#666', letterSpacing: '0.08em' }}>{s.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 2 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#555', fontSize: 18 }} /></InputAdornment>,
            }}
          />
        </CardContent>
      </Card>

      {/* Client Cards */}
      <Grid container spacing={2}>
        {filtered.map((client) => {
          const tier = tierColors[client.tier];
          return (
            <Grid item xs={12} sm={6} lg={4} key={client.id}>
              <Card>
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                    <Avatar sx={{
                      width: 48, height: 48,
                      background: 'linear-gradient(135deg, rgba(200,155,109,0.3), rgba(160,120,64,0.2))',
                      color: '#C89B6D', fontSize: '1.2rem',
                      fontFamily: "'Cormorant Garamond', serif",
                      border: '2px solid rgba(200,155,109,0.3)',
                    }}>
                      {client.name[0]}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <Typography variant="body1" sx={{ color: '#F0EAE1', fontWeight: 600, fontFamily: "'Jost', sans-serif" }}>
                          {client.name}
                        </Typography>
                        <Chip label={client.tier} size="small" sx={{
                          background: tier.bg, color: tier.color,
                          border: `1px solid ${tier.border}`,
                          fontSize: '0.62rem', height: 18, fontWeight: 600,
                        }} />
                      </Box>
                      <Typography variant="caption" sx={{ color: '#555', display: 'block' }}>{client.email}</Typography>
                      <Typography variant="caption" sx={{ color: '#555' }}>{client.phone}</Typography>
                    </Box>
                  </Box>

                  <Divider sx={{ mb: 2, borderColor: 'rgba(200,155,109,0.08)' }} />

                  <Grid container spacing={1.5} sx={{ mb: 2 }}>
                    <Grid item xs={4} sx={{ textAlign: 'center' }}>
                      <Typography variant="body2" sx={{ color: '#C89B6D', fontWeight: 700, fontSize: '1rem' }}>{client.visits}</Typography>
                      <Typography variant="caption" sx={{ color: '#555', fontSize: '0.65rem' }}>Visits</Typography>
                    </Grid>
                    <Grid item xs={4} sx={{ textAlign: 'center', borderLeft: '1px solid rgba(200,155,109,0.1)', borderRight: '1px solid rgba(200,155,109,0.1)' }}>
                      <Typography variant="body2" sx={{ color: '#4CAF50', fontWeight: 700, fontSize: '0.9rem' }}>₹{(client.spend / 1000).toFixed(0)}K</Typography>
                      <Typography variant="caption" sx={{ color: '#555', fontSize: '0.65rem' }}>Total Spend</Typography>
                    </Grid>
                    <Grid item xs={4} sx={{ textAlign: 'center' }}>
                      <Rating value={client.rating} precision={0.5} readOnly size="small" sx={{ '& .MuiRating-iconFilled': { color: '#C89B6D' }, fontSize: '0.7rem' }} />
                      <Typography variant="caption" sx={{ color: '#555', fontSize: '0.65rem', display: 'block' }}>Rating</Typography>
                    </Grid>
                  </Grid>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="caption" sx={{ color: '#444' }}>Last visit: {client.lastVisit}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button variant="outlined" size="small" sx={{ flex: 1, fontSize: '0.65rem', py: 0.75 }}>View Profile</Button>
                    <Button variant="contained" size="small" sx={{ flex: 1, fontSize: '0.65rem', py: 0.75 }}>Book</Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
