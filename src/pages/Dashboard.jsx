import React from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Avatar,
  LinearProgress, Chip, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Rating, Divider
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleIcon from '@mui/icons-material/People';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import StarIcon from '@mui/icons-material/Star';
import DiamondIcon from '@mui/icons-material/Diamond';
import SpeedIcon from '@mui/icons-material/Speed';
import { salonData } from '../data/salonData';

const { dashboardStats, appointments, topStylists, customerReviews, analytics } = salonData;

function StatCard({ title, value, subtitle, icon: Icon, color, trend }) {
  return (
    <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <Box sx={{
        position: 'absolute', top: -20, right: -20,
        width: 80, height: 80, borderRadius: '50%',
        background: `${color}15`,
      }} />
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
          <Box sx={{
            p: 1, borderRadius: '8px',
            background: `${color}20`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon sx={{ color, fontSize: 20 }} />
          </Box>
          {trend && (
            <Chip
              label={trend}
              size="small"
              sx={{
                background: 'rgba(76,175,80,0.1)',
                color: '#4CAF50',
                fontSize: '0.65rem',
                height: 20,
                fontFamily: "'Jost', sans-serif",
              }}
            />
          )}
        </Box>
        <Typography variant="h4" sx={{ color: '#F0EAE1', fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, mb: 0.5 }}>
          {value}
        </Typography>
        <Typography variant="caption" sx={{ color: '#A89880', letterSpacing: '0.08em', display: 'block' }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" sx={{ color: '#555', fontSize: '0.7rem' }}>
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

function StatusChip({ status }) {
  const map = {
    Confirmed: { bg: 'rgba(76,175,80,0.12)', color: '#4CAF50', border: 'rgba(76,175,80,0.3)' },
    Pending: { bg: 'rgba(255,152,0,0.12)', color: '#FF9800', border: 'rgba(255,152,0,0.3)' },
    Completed: { bg: 'rgba(200,155,109,0.12)', color: '#C89B6D', border: 'rgba(200,155,109,0.3)' },
  };
  const s = map[status] || map.Pending;
  return (
    <Chip label={status} size="small" sx={{
      background: s.bg, color: s.color,
      border: `1px solid ${s.border}`,
      fontSize: '0.65rem', height: 20,
      fontFamily: "'Jost', sans-serif", letterSpacing: '0.05em',
    }} />
  );
}

export default function Dashboard() {
  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1400, mx: 'auto' }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <DiamondIcon sx={{ color: '#C89B6D', fontSize: 16 }} />
          <Typography variant="overline" sx={{ color: '#C89B6D', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
            OVERVIEW
          </Typography>
        </Box>
        <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300, mb: 0.5 }}>
          Good Morning, Admin
        </Typography>
        <Typography variant="body2" sx={{ color: '#666' }}>
          Here's what's happening at Veloura Luxe today.
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={6} sm={4} lg={2}>
          <StatCard title="TOTAL CLIENTS" value={dashboardStats.totalCustomers.toLocaleString()} icon={PeopleIcon} color="#C89B6D" trend="+12%" />
        </Grid>
        <Grid item xs={6} sm={4} lg={2}>
          <StatCard title="MONTHLY REVENUE" value={`₹${(dashboardStats.monthlyRevenue / 100000).toFixed(1)}L`} icon={TrendingUpIcon} color="#4CAF50" trend="+15%" />
        </Grid>
        <Grid item xs={6} sm={4} lg={2}>
          <StatCard title="SATISFACTION" value={`${dashboardStats.customerSatisfaction}/5`} icon={StarIcon} color="#FFD700" />
        </Grid>
       
        <Grid item xs={6} sm={4} lg={2}>
          <StatCard title="PREMIUM CLIENTS" value={dashboardStats.premiumClients} icon={DiamondIcon} color="#00BCD4" />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Revenue Chart */}
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#C89B6D', mb: 0.5, fontSize: '0.75rem' }}>REVENUE TREND</Typography>
              <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 3, fontWeight: 300 }}>Monthly Performance</Typography>
              <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 140 }}>
                {analytics.monthlyRevenue.map((item, i) => {
                  const max = Math.max(...analytics.monthlyRevenue.map(r => r.revenue));
                  const h = (item.revenue / max) * 100;
                  const isLast = i === analytics.monthlyRevenue.length - 1;
                  return (
                    <Box key={item.month} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                      <Typography variant="caption" sx={{ color: isLast ? '#C89B6D' : '#555', fontSize: '0.65rem' }}>
                        ₹{(item.revenue / 100000).toFixed(1)}L
                      </Typography>
                      <Box sx={{
                        width: '100%', height: `${h}%`, minHeight: 8,
                        borderRadius: '4px 4px 0 0',
                        background: isLast
                          ? 'linear-gradient(180deg, #C89B6D 0%, #A07840 100%)'
                          : 'rgba(200,155,109,0.25)',
                        boxShadow: isLast ? '0 0 20px rgba(200,155,109,0.3)' : 'none',
                        transition: 'all 0.3s',
                        '&:hover': { background: 'linear-gradient(180deg, #D4AE82 0%, #B08950 100%)' },
                      }} />
                      <Typography variant="caption" sx={{ color: '#555', fontSize: '0.65rem' }}>{item.month}</Typography>
                    </Box>
                  );
                })}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Service Popularity */}
        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#C89B6D', mb: 0.5, fontSize: '0.75rem' }}>SERVICE ANALYTICS</Typography>
              <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 3, fontWeight: 300 }}>Top Services</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {analytics.servicePopularity.map((item) => {
                  const max = Math.max(...analytics.servicePopularity.map(s => s.bookings));
                  const pct = (item.bookings / max) * 100;
                  return (
                    <Box key={item.service}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                        <Typography variant="body2" sx={{ color: '#ccc', fontFamily: "'Jost', sans-serif", fontSize: '0.82rem' }}>
                          {item.service}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#C89B6D', fontFamily: "'Jost', sans-serif", fontSize: '0.82rem' }}>
                          {item.bookings.toLocaleString()}
                        </Typography>
                      </Box>
                      <LinearProgress variant="determinate" value={pct} sx={{ height: 5, borderRadius: 3 }} />
                    </Box>
                  );
                })}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Appointments Table */}
        {/* <Grid item xs={12} lg={8}>
          <Card>
            <CardContent sx={{ p: 3, pb: '16px !important' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="h6" sx={{ color: '#C89B6D', fontSize: '0.75rem' }}>TODAY'S SCHEDULE</Typography>
                  <Typography variant="h5" sx={{ color: '#F0EAE1', fontWeight: 300 }}>Upcoming Appointments</Typography>
                </Box>
              </Box>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {['ID', 'CLIENT', 'SERVICE', 'TIME', 'STAFF', 'AMOUNT', 'STATUS'].map(h => (
                        <TableCell key={h}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {appointments.map((apt) => (
                      <TableRow key={apt.appointmentId} sx={{ '&:hover': { background: 'rgba(200,155,109,0.04)' } }}>
                        <TableCell sx={{ color: '#666', fontSize: '0.72rem' }}>{apt.appointmentId}</TableCell>
                        <TableCell sx={{ color: '#F0EAE1', fontSize: '0.82rem', fontWeight: 500 }}>{apt.customer}</TableCell>
                        <TableCell sx={{ color: '#A89880', fontSize: '0.78rem' }}>{apt.service}</TableCell>
                        <TableCell sx={{ color: '#C89B6D', fontSize: '0.78rem' }}>{apt.time}</TableCell>
                        <TableCell sx={{ color: '#A89880', fontSize: '0.78rem' }}>{apt.assignedTo}</TableCell>
                        <TableCell sx={{ color: '#4CAF50', fontSize: '0.82rem', fontWeight: 600 }}>₹{apt.amount.toLocaleString()}</TableCell>
                        <TableCell><StatusChip status={apt.status} /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid> */}

        {/* Top Stylists */}
        {/* <Grid item xs={12} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#C89B6D', mb: 0.5, fontSize: '0.75rem' }}>OUR TEAM</Typography>
              <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 2.5, fontWeight: 300 }}>Top Stylists</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {topStylists.map((stylist, i) => (
                  <Box key={stylist.name}>
                    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                      <Avatar src={stylist.image} sx={{ width: 44, height: 44, border: '2px solid rgba(200,155,109,0.3)' }} />
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" sx={{ color: '#F0EAE1', fontWeight: 600, fontFamily: "'Jost', sans-serif", fontSize: '0.85rem' }}>
                          {stylist.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#666', fontSize: '0.7rem', display: 'block' }}>
                          {stylist.role}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.25 }}>
                          <Rating value={stylist.rating} precision={0.1} readOnly size="small" sx={{ fontSize: '0.7rem', '& .MuiRating-iconFilled': { color: '#C89B6D' } }} />
                          <Typography variant="caption" sx={{ color: '#A89880', fontSize: '0.68rem' }}>
                            {stylist.clients.toLocaleString()} clients
                          </Typography>
                        </Box>
                      </Box>
                      <Chip
                        label={`#${i + 1}`}
                        size="small"
                        sx={{
                          background: i === 0 ? 'rgba(200,155,109,0.2)' : 'rgba(255,255,255,0.05)',
                          color: i === 0 ? '#C89B6D' : '#555',
                          height: 20, fontSize: '0.65rem',
                        }}
                      />
                    </Box>
                    {i < topStylists.length - 1 && <Divider sx={{ mt: 2, borderColor: 'rgba(200,155,109,0.08)' }} />}
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid> */}

        {/* Reviews */}
        <Grid item xs={12}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#C89B6D', mb: 0.5, fontSize: '0.75rem' }}>TESTIMONIALS</Typography>
              <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 3, fontWeight: 300 }}>Client Reviews</Typography>
              <Grid container spacing={2}>
                {customerReviews.map((review) => (
                  <Grid item xs={12} md={4} key={review.name}>
                    <Box sx={{
                      p: 2.5, borderRadius: '8px',
                      border: '1px solid rgba(200,155,109,0.12)',
                      background: 'rgba(200,155,109,0.03)',
                      height: '100%',
                    }}>
                      <Rating value={review.rating} readOnly size="small" sx={{ mb: 1.5, '& .MuiRating-iconFilled': { color: '#C89B6D' } }} />
                      <Typography variant="body2" sx={{ color: '#A89880', fontSize: '0.82rem', fontStyle: 'italic', mb: 2, lineHeight: 1.6 }}>
                        "{review.review}"
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar src={review.image} sx={{ width: 32, height: 32 }} />
                        <Box>
                          <Typography variant="body2" sx={{ color: '#F0EAE1', fontSize: '0.82rem', fontWeight: 600 }}>{review.name}</Typography>
                          <Typography variant="caption" sx={{ color: '#666', fontSize: '0.7rem' }}>{review.service}</Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
