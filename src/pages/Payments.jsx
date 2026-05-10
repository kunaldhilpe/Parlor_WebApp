import React from 'react';
import {
  Box, Grid, Card, CardContent, Typography,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip
} from '@mui/material';
import DiamondIcon from '@mui/icons-material/Diamond';
import { salonData } from '../data/salonData';

const { appointments } = salonData;

export default function Payments() {
  const total = appointments.reduce((a, b) => a + b.amount, 0);
  const paid = appointments.filter(a => a.paymentStatus === 'Paid').reduce((a, b) => a + b.amount, 0);

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1400, mx: 'auto' }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <DiamondIcon sx={{ color: '#C89B6D', fontSize: 16 }} />
          <Typography variant="overline" sx={{ color: '#C89B6D', fontSize: '0.7rem', letterSpacing: '0.2em' }}>
            FINANCIALS
          </Typography>
        </Box>
        <Typography variant="h3" sx={{ color: '#F0EAE1', fontWeight: 300 }}>Payments</Typography>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Collected', value: `₹${paid.toLocaleString()}`, color: '#4CAF50' },
          { label: 'Total Billed', value: `₹${total.toLocaleString()}`, color: '#C89B6D' },
          { label: 'Monthly Revenue', value: '₹28.45L', color: '#7986CB' },
          { label: 'Pending Amount', value: `₹${(total - paid).toLocaleString()}`, color: '#FF9800' },
        ].map(s => (
          <Grid item xs={6} sm={3} key={s.label}>
            <Card>
              <CardContent sx={{ p: 2.5, textAlign: 'center' }}>
                <Typography variant="h4" sx={{ color: s.color, fontWeight: 500 }}>{s.value}</Typography>
                <Typography variant="caption" sx={{ color: '#666', letterSpacing: '0.06em' }}>{s.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card>
        <CardContent sx={{ p: 3, pb: '16px !important' }}>
          <Typography variant="h6" sx={{ color: '#C89B6D', mb: 0.5, fontSize: '0.75rem' }}>TRANSACTIONS</Typography>
          <Typography variant="h5" sx={{ color: '#F0EAE1', mb: 2, fontWeight: 300 }}>Recent Payments</Typography>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {['APT ID', 'CLIENT', 'SERVICE', 'AMOUNT', 'DATE', 'PAYMENT STATUS'].map(h => (
                    <TableCell key={h}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {appointments.map(apt => {
                  const map = {
                    'Paid': { bg: 'rgba(76,175,80,0.1)', color: '#4CAF50', border: 'rgba(76,175,80,0.3)' },
                    'Advance Paid': { bg: 'rgba(255,152,0,0.1)', color: '#FF9800', border: 'rgba(255,152,0,0.3)' },
                    'Unpaid': { bg: 'rgba(229,57,53,0.1)', color: '#E53935', border: 'rgba(229,57,53,0.3)' },
                  };
                  const s = map[apt.paymentStatus] || map['Unpaid'];
                  return (
                    <TableRow key={apt.appointmentId} sx={{ '&:hover': { background: 'rgba(200,155,109,0.03)' } }}>
                      <TableCell sx={{ color: '#555', fontSize: '0.72rem', fontFamily: 'monospace' }}>{apt.appointmentId}</TableCell>
                      <TableCell sx={{ color: '#F0EAE1', fontWeight: 500, fontSize: '0.82rem' }}>{apt.customer}</TableCell>
                      <TableCell sx={{ color: '#A89880', fontSize: '0.78rem' }}>{apt.service}</TableCell>
                      <TableCell sx={{ color: '#4CAF50', fontWeight: 600, fontSize: '0.88rem' }}>₹{apt.amount.toLocaleString()}</TableCell>
                      <TableCell sx={{ color: '#C89B6D', fontSize: '0.78rem' }}>{apt.date}</TableCell>
                      <TableCell>
                        <Chip label={apt.paymentStatus} size="small" sx={{
                          background: s.bg, color: s.color,
                          border: `1px solid ${s.border}`,
                          fontSize: '0.65rem', height: 20,
                          fontFamily: "'Jost', sans-serif",
                        }} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
}
