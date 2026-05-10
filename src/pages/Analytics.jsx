import React from 'react';
import {
  Box, Grid, Card, CardContent, Typography, LinearProgress, Divider
} from '@mui/material';
import DiamondIcon from '@mui/icons-material/Diamond';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { salonData } from '../data/salonData';

const { analytics, dashboardStats } = salonData;

export default function Analytics() {
  const maxRev = Math.max(...analytics.monthlyRevenue.map(r => r.revenue));

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1400, mx: 'auto' }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <DiamondIcon sx={{ color: '#C89B6D', fontSize: 16 }} />
          <Typography variant="overline" sx={{ color: '#C89B6D', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
            INSIGHTS
          </Typography>
        </Box>
        <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300 }}>
          Analytics Overview
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {[
          { label: 'Total Revenue (YTD)', value: '₹1.35 Cr', change: '+18%', positive: true },
          { label: 'Avg Monthly Revenue', value: '₹26.97L', change: '+12%', positive: true },
          { label: 'Total Bookings', value: '12,630', change: '+22%', positive: true },
          { label: 'Loyalty Members', value: dashboardStats.loyaltyMembers.toLocaleString(), change: '+532', positive: true },
        ].map(kpi => (
          <Grid item xs={6} sm={3} key={kpi.label}>
            <Card>
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <TrendingUpIcon sx={{ color: kpi.positive ? '#4CAF50' : '#E53935', fontSize: 20 }} />
                  <Typography variant="caption" sx={{
                    color: kpi.positive ? '#4CAF50' : '#E53935',
                    background: kpi.positive ? 'rgba(76,175,80,0.1)' : 'rgba(229,57,53,0.1)',
                    px: 1, py: 0.25, borderRadius: '10px', fontSize: '0.65rem', fontWeight: 600,
                  }}>
                    {kpi.change}
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ color: '#F0EAE1', fontWeight: 500 }}>{kpi.value}</Typography>
                <Typography variant="caption" sx={{ color: '#666', letterSpacing: '0.05em' }}>{kpi.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Monthly Revenue */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#C89B6D', mb: 0.5, fontSize: '0.75rem' }}>PERFORMANCE</Typography>
              <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 4, fontWeight: 300 }}>Monthly Revenue (2026)</Typography>

              <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 200 }}>
                {analytics.monthlyRevenue.map((item, i) => {
                  const h = (item.revenue / maxRev) * 100;
                  const isLast = i === analytics.monthlyRevenue.length - 1;
                  return (
                    <Box key={item.month} sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                        <Typography variant="caption" sx={{
                          color: isLast ? '#C89B6D' : '#555',
                          fontSize: '0.7rem',
                          fontWeight: isLast ? 700 : 400,
                        }}>
                          ₹{(item.revenue / 100000).toFixed(1)}L
                        </Typography>
                        <Box sx={{
                          width: '70%', height: `${h * 1.8}px`, minHeight: 10,
                          borderRadius: '6px 6px 0 0',
                          background: isLast
                            ? 'linear-gradient(180deg, #E0BA94 0%, #C89B6D 50%, #A07840 100%)'
                            : i === analytics.monthlyRevenue.length - 2
                              ? 'rgba(200,155,109,0.4)'
                              : 'rgba(200,155,109,0.2)',
                          boxShadow: isLast ? '0 0 30px rgba(200,155,109,0.4)' : 'none',
                          transition: 'all 0.3s',
                          cursor: 'pointer',
                          '&:hover': { filter: 'brightness(1.2)' },
                        }} />
                      </Box>
                      <Typography variant="caption" sx={{ color: isLast ? '#C89B6D' : '#555', fontSize: '0.72rem', fontWeight: isLast ? 600 : 400 }}>
                        {item.month}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Service Breakdown */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#C89B6D', mb: 0.5, fontSize: '0.75rem' }}>BREAKDOWN</Typography>
              <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 3, fontWeight: 300 }}>Service Mix</Typography>

              {analytics.servicePopularity.map((item, i) => {
                const total = analytics.servicePopularity.reduce((a, b) => a + b.bookings, 0);
                const pct = Math.round((item.bookings / total) * 100);
                const colors = ['#C89B6D', '#7986CB', '#E91E63', '#00BCD4'];
                return (
                  <Box key={item.service} sx={{ mb: 2.5 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: colors[i] }} />
                        <Typography variant="body2" sx={{ color: '#ccc', fontSize: '0.82rem' }}>{item.service}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Typography variant="body2" sx={{ color: '#555', fontSize: '0.78rem' }}>{item.bookings.toLocaleString()}</Typography>
                        <Typography variant="body2" sx={{ color: colors[i], fontSize: '0.78rem', fontWeight: 600, minWidth: 32, textAlign: 'right' }}>{pct}%</Typography>
                      </Box>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={pct}
                      sx={{
                        height: 6, borderRadius: 3,
                        backgroundColor: `${colors[i]}20`,
                        '& .MuiLinearProgress-bar': { background: colors[i] },
                      }}
                    />
                  </Box>
                );
              })}

              <Divider sx={{ my: 2, borderColor: 'rgba(200,155,109,0.1)' }} />
              <Box>
                <Typography variant="caption" sx={{ color: '#666', display: 'block', mb: 1 }}>
                  Total Bookings This Year
                </Typography>
                <Typography variant="h4" sx={{ color: '#C89B6D', fontFamily: "'Cormorant Garamond', serif" }}>
                  {analytics.servicePopularity.reduce((a, b) => a + b.bookings, 0).toLocaleString()}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Metrics Grid */}
        <Grid item xs={12}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ color: '#C89B6D', mb: 0.5, fontSize: '0.75rem' }}>KEY METRICS</Typography>
              <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 3, fontWeight: 300 }}>Business Health</Typography>
              <Grid container spacing={3}>
                {[
                  { label: 'Customer Retention', value: 87, unit: '%', color: '#4CAF50' },
                  { label: 'Booking Conversion', value: 73, unit: '%', color: '#C89B6D' },
                  { label: 'Staff Utilization', value: 91, unit: '%', color: '#7986CB' },
                  { label: 'Review Score', value: 98, unit: '%', color: '#FFD700' },
                ].map(metric => (
                  <Grid item xs={12} sm={6} md={3} key={metric.label}>
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" sx={{ color: '#888', fontSize: '0.82rem' }}>{metric.label}</Typography>
                        <Typography variant="body2" sx={{ color: metric.color, fontWeight: 700, fontSize: '0.9rem' }}>
                          {metric.value}{metric.unit}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={metric.value}
                        sx={{
                          height: 8, borderRadius: 4,
                          backgroundColor: `${metric.color}15`,
                          '& .MuiLinearProgress-bar': { background: metric.color },
                        }}
                      />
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
