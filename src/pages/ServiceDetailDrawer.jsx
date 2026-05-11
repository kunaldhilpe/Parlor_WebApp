import { useTheme } from "@emotion/react";
import {
  Avatar, Box, Button, Chip, Divider, Drawer, IconButton,
  Paper, Rating, Stack, Typography, useMediaQuery
} from "@mui/material";
import { useState, useEffect } from "react";
import { salonData } from "../data/salonData";
import CloseIcon from '@mui/icons-material/Close';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import StarIcon from '@mui/icons-material/Star';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import './cardjsxmodal.css';

const getServiceDetails = (serviceId, serviceName, category) => {
  const { topStylists, customerReviews } = salonData;

  const stylist = topStylists.find(s =>
    serviceName.toLowerCase().includes(s.specialization.toLowerCase().split(' ')[0]) ||
    s.specialization.toLowerCase().includes(serviceName.toLowerCase().split(' ')[0])
  ) || topStylists[0];

  const reviews = customerReviews.filter(r =>
    r.service.toLowerCase().includes(serviceName.toLowerCase().split(' ')[0])
  );

  return {
    overview: `${serviceName} is a premium service offered by our expert ${stylist?.name || 'specialist'}. Using only the finest products and techniques, we ensure a luxurious experience that leaves you feeling pampered and refreshed.`,
    benefits: [
      "Premium quality products used",
      "Certified and experienced specialist",
      "Hygienic and sanitized tools",
      "Complimentary beverages",
      "Post-service care guidance"
    ],
    process: [
      "Consultation to understand your needs",
      "Preparation and setup",
      "Main service procedure",
      "Final touches and inspection",
      "Aftercare recommendations"
    ],
    stylist,
    reviews: reviews.length > 0 ? reviews : [
      {
        name: "Priya Sharma", rating: 5,
        review: "Amazing experience! The service was top-notch and the staff was very professional.",
        service: serviceName,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80"
      }
    ],
    preparationTips: [
      "Arrive 10 minutes before your appointment",
      "Avoid applying heavy products before the service",
      "Communicate any allergies or sensitivities",
      "Wear comfortable clothing"
    ]
  };
};

/* ─── Staggered reveal hook ─────────────────────────────────── */
function useStaggeredVisible(open, count, baseDelay = 80) {
  const [visibleCount, setVisibleCount] = useState(0);
  useEffect(() => {
    if (!open) { setVisibleCount(0); return; }
    let i = 0;
    const tick = () => {
      i++;
      setVisibleCount(i);
      if (i < count) setTimeout(tick, baseDelay);
    };
    setTimeout(tick, 120);
  }, [open, count, baseDelay]);
  return visibleCount;
}

/* ─── Tiny animated item wrapper ────────────────────────────── */
function AnimItem({ visible, delay = 0, direction = 'up', children, sx = {} }) {
  const transforms = {
    up: 'translateY(18px)',
    left: 'translateX(-18px)',
    right: 'translateX(18px)',
    scale: 'scale(0.92)',
  };
  return (
    <Box
      sx={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : transforms[direction],
        transition: `opacity 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms,
                     transform 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        ...sx
      }}
    >
      {children}
    </Box>
  );
}

/* ─── Main Component ─────────────────────────────────────────── */
export function ServiceDetailDrawer({ open, service, onClose, categoryName }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [mounted, setMounted] = useState(false);

  // Stagger reveal for list items
  const benefitsVisible = useStaggeredVisible(open, 5, 70);
  const tipsVisible = useStaggeredVisible(open, 4, 80);
  const reviewsVisible = useStaggeredVisible(open, 3, 120);

  useEffect(() => {
    if (open) setTimeout(() => setMounted(true), 50);
    else setMounted(false);
  }, [open]);

  if (!service) return null;
  const details = getServiceDetails(service.id, service.name, categoryName);

  const dates = ['Today', 'Tomorrow', 'Wed, 14 May', 'Thu, 15 May', 'Fri, 16 May'];
  const times = ["10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"];

  // const handlePayment = (service) => {
  //   // console.log(service);
    
  //   const paymentData = {
  //     pa: '9082868493@ptyes',
  //     pn: 'Kunal Dhilpe',
  //     am: service.price,
  //     cu: 'INR',
  //     tn: `Booking for ${service.name}`
  //   };

  //   const query = new URLSearchParams(paymentData).toString();

  //   window.open(`upi://pay?${query}`, '_self');
  // };

  /* shared gold chip style */
  const goldChip = (active) => ({
    bgcolor: active ? '#C89B6D' : '#1e1e1e',
    color: active ? '#000' : '#aaa',
    border: `1px solid ${active ? '#C89B6D' : '#333'}`,
    fontWeight: active ? 600 : 400,
    transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
    '&:hover': {
      bgcolor: active ? '#d4aa80' : '#2a2a2a',
      transform: 'translateY(-3px)',
      boxShadow: active ? '0 6px 18px rgba(200,155,109,0.4)' : '0 4px 12px rgba(0,0,0,0.3)',
    },
    '&:active': { transform: 'translateY(0)' }
  });

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: '82%', md: '58%', lg: '44%' },
          bgcolor: '#0d0d0d',
          color: '#F0EAE1',
          overflow: 'hidden',
        }
      }}
      SlideProps={{ timeout: { enter: 520, exit: 380 } }}
    >
      <Box sx={{ height: '100%', overflowY: 'auto', overflowX: 'hidden' }}
        className="luxe-drawer-scroll">

        {/* ── Hero Image ─────────────────────────────────── */}
        <Box sx={{ position: 'relative', overflow: 'hidden' }}>
          <Box
            component="img"
            src={service.image}
            alt={service.name}
            sx={{
              width: '100%',
              height: { xs: 220, md: 310 },
              objectFit: 'cover',
              transform: mounted ? 'scale(1)' : 'scale(1.06)',
              transition: 'transform 0.9s cubic-bezier(0.22,1,0.36,1)',
              display: 'block',
            }}
          />
          {/* Gradient overlay */}
          <Box sx={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.6) 100%)',
          }} />

          {/* Close button */}
          <IconButton
            onClick={onClose}
            sx={{
              position: 'absolute', top: 14, right: 14,
              bgcolor: 'rgba(0,0,0,0.55)',
              backdropFilter: 'blur(8px)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.12)',
              transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
              '&:hover': {
                bgcolor: 'rgba(200,155,109,0.9)',
                transform: 'rotate(90deg) scale(1.1)',
                color: '#000',
              }
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>

          {/* Category pill */}
          <Box
            sx={{
              position: 'absolute', bottom: 16, left: 16,
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(10px)',
              transition: 'all 0.55s cubic-bezier(0.22,1,0.36,1) 0.25s',
            }}
          >
            <Chip
              label={categoryName}
              size="small"
              sx={{
                bgcolor: 'rgba(200,155,109,0.85)',
                backdropFilter: 'blur(8px)',
                color: '#000',
                fontWeight: 600,
                letterSpacing: '0.5px',
                fontSize: 11,
              }}
            />
          </Box>
        </Box>

        <Box sx={{ p: { xs: 2.5, md: 3.5 } }}>

          {/* ── Service Header ──────────────────────────── */}
          <AnimItem visible={mounted} delay={60} direction="up" sx={{ mb: 2.5 }}>
            <Typography
              variant="h4"
              sx={{
                color: '#F0EAE1', fontWeight: 300, mb: 1.5,
                fontFamily: "'Cormorant Garamond', serif",
                letterSpacing: '0.5px'
              }}
            >
              {service.name}
            </Typography>

            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
              {[
                { icon: <AccessTimeIcon sx={{ fontSize: 15 }} />, label: service.duration },
                { icon: <PersonIcon sx={{ fontSize: 15 }} />, label: service.specialist },
                { icon: <StarIcon sx={{ fontSize: 15 }} />, label: `${service.rating} ★` },
              ].map((chip, i) => (
                <Chip
                  key={i}
                  icon={chip.icon}
                  label={chip.label}
                  size="small"
                  sx={{
                    ...goldChip(false),
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? 'none' : 'translateY(8px)',
                    transition: `all 0.5s cubic-bezier(0.22,1,0.36,1) ${160 + i * 80}ms`,
                  }}
                />
              ))}
            </Stack>

            <Typography variant="body2" sx={{ color: '#999', lineHeight: 1.75 }}>
              {details.overview}
            </Typography>
          </AnimItem>

          <LuxeDivider />

          {/* ── Price & Booking ─────────────────────────── */}
          <AnimItem visible={mounted} delay={200} direction="up" sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 0.5 }}>
              <Typography
                variant="h4"
                sx={{
                  color: '#C89B6D',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                }}
              >
                ₹{service.price.toLocaleString()}
              </Typography>
              <Typography variant="caption" sx={{ color: '#555' }}>incl. taxes</Typography>
            </Box>

            {service.availability ? (
              <Paper sx={{
                mt: 2, p: 2.5,
                bgcolor: '#141414',
                border: '1px solid #272727',
                borderRadius: 3,
                transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
                '&:hover': {
                  borderColor: '#C89B6D',
                  boxShadow: '0 0 0 1px rgba(200,155,109,0.15), 0 8px 32px rgba(200,155,109,0.08)'
                }
              }}>
                <Typography variant="subtitle2" sx={{ color: '#C89B6D', mb: 2, letterSpacing: '0.8px', fontSize: 11, textTransform: 'uppercase' }}>
                  Book Appointment
                </Typography>

                {/* Date chips */}
                <Typography variant="caption" sx={{ color: '#555', mb: 1, display: 'block', letterSpacing: '0.5px' }}>
                  Select Date
                </Typography>
                <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap sx={{ mb: 2.5 }}>
                  {dates.map((date, i) => (
                    <Chip
                      key={date}
                      label={date}
                      size="small"
                      onClick={() => setSelectedDate(date)}
                      sx={{
                        ...goldChip(selectedDate === date),
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'none' : 'translateY(6px)',
                        transition: `opacity 0.45s cubic-bezier(0.22,1,0.36,1) ${280 + i * 55}ms,
                                     transform 0.45s cubic-bezier(0.22,1,0.36,1) ${280 + i * 55}ms,
                                     background-color 0.3s ease,
                                     box-shadow 0.3s ease,
                                     color 0.3s ease`,
                        mb: 0.8,
                      }}
                    />
                  ))}
                </Stack>

                {/* Time chips */}
                <Typography variant="caption" sx={{ color: '#555', mb: 1, display: 'block', letterSpacing: '0.5px' }}>
                  Select Time
                </Typography>
                <Stack direction="row" spacing={0.8} flexWrap="wrap" useFlexGap sx={{ mb: 2.5 }}>
                  {times.map((time, i) => (
                    <Chip
                      key={time}
                      label={time}
                      size="small"
                      onClick={() => setSelectedTime(time)}
                      sx={{
                        ...goldChip(selectedTime === time),
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'none' : 'translateY(6px)',
                        transition: `opacity 0.45s cubic-bezier(0.22,1,0.36,1) ${380 + i * 35}ms,
                                     transform 0.45s cubic-bezier(0.22,1,0.36,1) ${380 + i * 35}ms,
                                     background-color 0.3s ease,
                                     box-shadow 0.3s ease,
                                     color 0.3s ease`,
                        mb: 0.8,
                      }}
                    />
                  ))}
                </Stack>

                <Button
                  fullWidth
                  variant="contained"
                  disabled={!selectedDate || !selectedTime}
                  // onClick={(e) => {
                  //   e.stopPropagation();
                  //   handlePayment(service);
                  // }}
                  sx={{
                    bgcolor: '#C89B6D',
                    color: '#000',
                    fontWeight: 600,
                    letterSpacing: '0.5px',
                    py: 1.4,
                    borderRadius: 2,
                    boxShadow: '0 4px 20px rgba(200,155,109,0.3)',
                    transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
                    '&:hover': {
                      bgcolor: '#d4aa80',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 28px rgba(200,155,109,0.45)',
                    },
                    '&:active': {
                      transform: 'translateY(0)',
                      boxShadow: '0 3px 10px rgba(200,155,109,0.25)',
                    },
                    '&.Mui-disabled': {
                      bgcolor: '#2a2a2a',
                      color: '#444',
                    },
                  }}
                >
                  {selectedDate && selectedTime
                    ? `Confirm — ₹${service.price.toLocaleString()}`
                    : 'Select Date & Time'
                  }
                </Button>
              </Paper>
            ) : (
              <Button
                fullWidth variant="outlined" disabled
                sx={{ mt: 2, borderColor: '#333', color: '#555', borderRadius: 2 }}
              >
                Currently Unavailable — Join Waitlist
              </Button>
            )}
          </AnimItem>

          <LuxeDivider />

          {/* ── Benefits ────────────────────────────────── */}
          <Box sx={{ mb: 3 }}>
            <SectionTitle>Why Choose This Service?</SectionTitle>
            <Stack spacing={1.2}>
              {details.benefits.map((benefit, i) => (
                <Box
                  key={i}
                  sx={{
                    display: 'flex', alignItems: 'center', gap: 1.5,
                    opacity: benefitsVisible > i ? 1 : 0,
                    transform: benefitsVisible > i ? 'none' : 'translateX(-14px)',
                    transition: 'opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1)',
                    '&:hover': {
                      transform: 'translateX(6px)',
                      transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
                    }
                  }}
                >
                  <CheckCircleIcon sx={{ color: '#C89B6D', fontSize: 17, flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: '#bbb' }}>{benefit}</Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          <LuxeDivider />

          {/* ── Specialist ──────────────────────────────── */}
          {details.stylist && (
            <AnimItem visible={mounted} delay={350} direction="scale" sx={{ mb: 3 }}>
              <SectionTitle>Your Specialist</SectionTitle>
              <Paper
                sx={{
                  p: 2.5,
                  bgcolor: '#141414',
                  border: '1px solid #272727',
                  borderRadius: 3,
                  display: 'flex', gap: 2.5, alignItems: 'center', flexWrap: 'wrap',
                  transition: 'all 0.45s cubic-bezier(0.22,1,0.36,1)',
                  '&:hover': {
                    borderColor: '#C89B6D',
                    transform: 'translateX(8px)',
                    boxShadow: '0 4px 24px rgba(200,155,109,0.18)',
                  }
                }}
              >
                <Avatar
                  src={details.stylist.image}
                  sx={{
                    width: 68, height: 68,
                    border: '2px solid #C89B6D',
                    boxShadow: '0 0 0 4px rgba(200,155,109,0.12)',
                    transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)',
                    '&:hover': { transform: 'scale(1.08)' }
                  }}
                />
                <Box>
                  <Typography variant="h6" sx={{ color: '#F0EAE1', fontWeight: 400, fontFamily: "'Cormorant Garamond', serif" }}>
                    {details.stylist.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#C89B6D', display: 'block', mb: 0.4 }}>
                    {details.stylist.role}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#666' }}>
                    {details.stylist.experience} · {details.stylist.clients}+ happy clients
                  </Typography>
                </Box>
              </Paper>
            </AnimItem>
          )}

          <LuxeDivider />

          {/* ── Reviews ─────────────────────────────────── */}
          <Box sx={{ mb: 3 }}>
            <SectionTitle>Customer Reviews</SectionTitle>
            <Stack spacing={1.5}>
              {details.reviews.map((review, i) => (
                <Paper
                  key={i}
                  sx={{
                    p: 2.5,
                    bgcolor: '#141414',
                    border: '1px solid #272727',
                    borderRadius: 3,
                    opacity: reviewsVisible > i ? 1 : 0,
                    transform: reviewsVisible > i ? 'none' : 'translateY(16px)',
                    transition: 'opacity 0.55s cubic-bezier(0.22,1,0.36,1), transform 0.55s cubic-bezier(0.22,1,0.36,1)',
                    '&:hover': {
                      borderColor: '#C89B6D',
                      transform: 'translateX(8px)',
                      boxShadow: '0 4px 20px rgba(200,155,109,0.12)',
                      transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                    <Avatar
                      src={review.image}
                      sx={{
                        width: 40, height: 40,
                        border: '1.5px solid #333',
                        transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
                        '&:hover': { transform: 'scale(1.12)' }
                      }}
                    />
                    <Box>
                      <Typography variant="subtitle2" sx={{ color: '#F0EAE1', fontWeight: 500 }}>
                        {review.name}
                      </Typography>
                      <Rating
                        value={review.rating} size="small" readOnly
                        sx={{ '& .MuiRating-iconFilled': { color: '#C89B6D' } }}
                      />
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ color: '#888', lineHeight: 1.7 }}>
                    "{review.review}"
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#444', display: 'block', mt: 1 }}>
                    {review.service}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </Box>

          <LuxeDivider />

          {/* ── Prep Tips ───────────────────────────────── */}
          <Box sx={{ mb: 1 }}>
            <SectionTitle>Before You Arrive</SectionTitle>
            <Stack spacing={1.2}>
              {details.preparationTips.map((tip, i) => (
                <Box
                  key={i}
                  sx={{
                    display: 'flex', alignItems: 'center', gap: 1.5,
                    opacity: tipsVisible > i ? 1 : 0,
                    transform: tipsVisible > i ? 'none' : 'translateX(14px)',
                    transition: 'opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1)',
                    '&:hover': {
                      transform: 'translateX(-6px)',
                      transition: 'transform 0.35s cubic-bezier(0.22,1,0.36,1)',
                    }
                  }}
                >
                  <EventAvailableIcon sx={{ color: '#C89B6D', fontSize: 17, flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: '#bbb' }}>{tip}</Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Bottom padding */}
          <Box sx={{ height: 32 }} />
        </Box>
      </Box>
    </Drawer>
  );
}

/* ─── Small reusable helpers ────────────────────────────────── */
function SectionTitle({ children }) {
  return (
    <Typography
      variant="subtitle1"
      sx={{
        color: '#C89B6D',
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 600,
        fontSize: 18,
        letterSpacing: '0.3px',
        mb: 2,
      }}
    >
      {children}
    </Typography>
  );
}

function LuxeDivider() {
  return (
    <Divider
      sx={{
        borderColor: 'transparent',
        borderImage: 'linear-gradient(90deg, transparent, rgba(200,155,109,0.25), transparent) 1',
        my: 3,
      }}
    />
  );
}