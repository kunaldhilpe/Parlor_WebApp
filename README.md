# Veloura Luxe Salon & Beauty Studio

A full-featured luxury salon management dashboard built with React + Vite + Material UI.

## Tech Stack

- **React 18** – UI library
- **Vite** – Build tool
- **Material UI (MUI) v5** – Component library
- **React Router v6** – Client-side navigation

## Features

- 📊 **Dashboard** – KPI stats, revenue bar chart, appointment table, top stylists, reviews
- 📅 **Appointments** – Full appointment management with status filters
- 👥 **Clients** – Client directory with tier system (Diamond/Gold/Silver)
- 💅 **Salon Services** – Categorized service cards with booking availability
- 👩‍💼 **Staff Management** – Staff profiles with performance metrics
- 📈 **Analytics** – Revenue trends and service popularity breakdown
- 💳 **Payments** – Transaction history and payment tracking
- 🖼️ **Gallery & Offers** – Studio gallery and promotional offers
- 📞 **Contact Us** – Contact form and support team details

## Getting Started

### Prerequisites

- Node.js 18+ installed

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173`

## Theme

The app uses a luxury dark theme:
- **Primary**: `#C89B6D` (warm gold)
- **Background**: `#0D0D0D` (deep black)
- **Typography**: Cormorant Garamond (display) + Jost (body)

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx
│   └── TopBar.jsx
├── data/
│   └── salonData.js
├── pages/
│   ├── Dashboard.jsx
│   ├── Appointments.jsx
│   ├── Clients.jsx
│   ├── Services.jsx
│   ├── StaffManagement.jsx
│   ├── Analytics.jsx
│   ├── Payments.jsx
│   ├── ContactUs.jsx
│   └── Gallery.jsx
├── theme/
│   └── theme.js
├── App.jsx
└── main.jsx
```
