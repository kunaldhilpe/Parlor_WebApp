// Sidebar.jsx
import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
  Avatar,
  Chip,
} from "@mui/material";

import { useNavigate, useLocation, Navigate } from "react-router-dom";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import SpaRoundedIcon from "@mui/icons-material/SpaRounded";
import ContentCutRoundedIcon from "@mui/icons-material/ContentCutRounded";
import BrushRoundedIcon from "@mui/icons-material/BrushRounded";
import FaceRetouchingNaturalRoundedIcon from "@mui/icons-material/FaceRetouchingNaturalRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import SupportAgentRoundedIcon from "@mui/icons-material/SupportAgentRounded";
import CollectionsRoundedIcon from "@mui/icons-material/CollectionsRounded";

const DRAWER_WIDTH = 280;

const menuItems = [
  {
    title: "Dashboard",
    icon: <DashboardRoundedIcon />,
    path: "/",
  },

  {
    title: "Salon Services",
    icon: <SpaRoundedIcon />,
    path: "/services",
  },
  {
    title: "Gallery",
    icon: <CollectionsRoundedIcon />,
    path: "/gallery",
  },

  {
    title: "Clients",
    icon: <PeopleAltRoundedIcon />,
    path: "/clients",
  },


];

export default function Sidebar({
  mobileOpen,
  onClose,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);

    if (onClose) {
      onClose();
    }
  };

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: `
          linear-gradient(
            180deg,
            #111111 0%,
            #161616 100%
          )
        `,
      }}
    >
      {/* Logo Section */}
      <Box
        sx={{
          p: 3,
          borderBottom: "1px solid rgba(200,155,109,0.12)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(200,155,109,0.15) 0%, transparent 70%)",
          }}
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            position: "relative",
            zIndex: 2,
          }}
              onClick={(() => navigate('/'))}

        >
          <Avatar
            sx={{
              width: 52,
              height: 52,
              background:
                "linear-gradient(135deg, #C89B6D 0%, #9C6B30 100%)",
              fontSize: "1.4rem",
              fontWeight: 700,
              color: "#111",
              boxShadow: "0 10px 30px rgba(200,155,109,0.35)",
            }}
          >
            K
          </Avatar>

          <Box>
            <Typography
              sx={{
                color: "#F5D3AC",
                fontSize: "1.15rem",
                fontWeight: 700,
                letterSpacing: "0.04em",
                lineHeight: 0.7,
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
                Kunal Dhilpe      
            </Typography>
          </Box>
        </Box>


      </Box>

      {/* Navigation */}
      <Box
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 1.5,
          py: 2,
          "&::-webkit-scrollbar": {
            width: 6,
          },
          "&::-webkit-scrollbar-thumb": {
            background: "rgba(200,155,109,0.2)",
            borderRadius: 10,
          },
        }}
      >
        <List disablePadding>
          {menuItems.map((item) => {
            const active =
              location.pathname === item.path;

            return (
              <ListItem
                key={item.title}
                disablePadding
                sx={{
                  mb: 0.8,
                }}
              >
                <ListItemButton
                  onClick={() =>
                    handleNavigation(item.path)
                  }
                  sx={{
                    minHeight: 52,
                    borderRadius: "14px",
                    px: 1.5,
                    transition: "all 0.25s ease",

                    background: active
                      ? `
                        linear-gradient(
                          90deg,
                          rgba(200,155,109,0.18),
                          rgba(200,155,109,0.05)
                        )
                      `
                      : "transparent",

                    border: active
                      ? "1px solid rgba(200,155,109,0.2)"
                      : "1px solid transparent",

                    "&:hover": {
                      background:
                        "rgba(255,255,255,0.04)",
                      transform: "translateX(4px)",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 42,
                      color: active
                        ? "#D9B58B"
                        : "#707070",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>

                  <ListItemText
                    primary={item.title}
                    primaryTypographyProps={{
                      fontSize: "0.9rem",
                      fontWeight: active ? 600 : 500,
                      color: active
                        ? "#F3D5B4"
                        : "#A2A2A2",
                      letterSpacing: "0.02em",
                    }}
                  />

                  {active && (
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: "#C89B6D",
                        boxShadow:
                          "0 0 14px rgba(200,155,109,0.9)",
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* Bottom Premium Card */}
      <Box sx={{ p: 2 }}>
        <Divider
          sx={{
            borderColor: "rgba(200,155,109,0.1)",
            mb: 2,
          }}
        />

        <Box
          sx={{
            borderRadius: "18px",
            p: 2,
            background: `
              linear-gradient(
                135deg,
                rgba(200,155,109,0.18),
                rgba(200,155,109,0.05)
              )
            `,
            border:
              "1px solid rgba(200,155,109,0.18)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: -30,
              right: -30,
              width: 100,
              height: 100,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255,255,255,0.12), transparent)",
            }}
          />
          <Typography
            onClick={() => {

              navigate('/contact')
              if (onClose) {
                onClose();
              }
            }
            }
          >
            Contact Us

          </Typography>
        </Box>
      </Box>
    </Box >
  );

  return (
    <>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: {
            xs: "block",
            md: "none",
          },

          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            background: "#111",
            borderRight:
              "1px solid rgba(200,155,109,0.12)",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: {
            xs: "none",
            md: "block",
          },

          width: DRAWER_WIDTH,
          flexShrink: 0,

          "& .MuiDrawer-paper": {
            width: DRAWER_WIDTH,
            boxSizing: "border-box",
            background: "#111111",
            borderRight:
              "1px solid rgba(200,155,109,0.12)",
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}