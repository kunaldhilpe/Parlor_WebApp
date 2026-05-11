import { Box, Button, Card, CardContent, CardMedia, Rating, Typography } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';

export function ServiceCard({ service, onViewDetails }) {
    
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
                            handlePayment(service);
                        }}
                        sx={{
                            fontSize: '0.65rem',
                            py: 0.75,
                            px: 2
                        }}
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