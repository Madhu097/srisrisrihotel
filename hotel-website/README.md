# Sri Sri Sri Hotel - Official Website

A modern, professional single-page website for Sri Sri Sri Hotel, a trusted 3-star hotel in Khammam, Telangana.

## 🌟 Features

- **High-Quality Imagery** - Curated stock photos for a premium look
- **Modern React Application** - Built with React + Vite for optimal performance
- **Responsive Design** - Fully responsive across all devices (mobile, tablet, desktop)
- **Smooth Animations** - Eye-catching scroll animations and micro-interactions
- **SEO Optimized** - Proper meta tags, semantic HTML, and structured data
- **Direct Booking Focus** - Emphasis on direct bookings with exclusive discounts
- **Professional UI/UX** - Clean, modern design with glassmorphism effects

## 📋 Sections

1. **Hero Section** - Engaging introduction with CTAs and stats
2. **About** - Hotel overview and key features
3. **Rooms & Amenities** - Room categories with filtering and amenities grid
4. **Food & Dining** - Restaurant and dining services
5. **Book Direct & Save** - Booking form with direct booking benefits
6. **Gallery** - Image showcase with lightbox
7. **Guest Reviews** - Google reviews and ratings display
8. **Location & Map** - Address, landmarks, and map integration
9. **Contact** - Contact information and final CTA
10. **Footer** - Comprehensive footer with links and info

## 🎨 Design System

### Color Palette
- **Primary Red**: #E60D12
- **Dark**: #1F2320
- **White**: #FFFFFF
- **Off-White**: #FAFAFA

### Typography
- **Headings**: Outfit (Google Font)
- **Body**: Inter (Google Font)

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd hotel-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist` folder.

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
hotel-website/
├── public/
│   ├── logo.jpg              # Hotel logo
│   └── color-palette.png     # Color palette reference
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── Hero.jsx          # Hero section
│   │   ├── About.jsx         # About section
│   │   ├── Rooms.jsx         # Rooms & amenities
│   │   ├── Dining.jsx        # Dining section
│   │   ├── Booking.jsx       # Booking form
│   │   ├── Gallery.jsx       # Image gallery
│   │   ├── Reviews.jsx       # Guest reviews
│   │   ├── Location.jsx      # Location & map
│   │   ├── Contact.jsx       # Contact section
│   │   └── Footer.jsx        # Footer
│   ├── App.jsx               # Main app component
│   ├── App.css               # App-specific styles
│   ├── index.css             # Design system & global styles
│   └── main.jsx              # Entry point
├── index.html                # HTML template
├── package.json              # Dependencies
└── README.md                 # This file
```

## 🔧 Customization

### Adding Real Images

Replace the image placeholders in components with actual hotel photos:

1. Add images to the `public` folder
2. Update the image sources in components
3. Recommended image sizes:
   - Hero: 1920x1080px
   - Rooms: 800x600px
   - Gallery: 1200x800px

### Google Maps Integration

To add the Google Maps embed:

1. Get your Google Maps embed code from [Google Maps](https://www.google.com/maps)
2. Replace the placeholder in `Location.jsx` with:
```jsx
<iframe
  src="YOUR_GOOGLE_MAPS_EMBED_URL"
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>
```

### Booking Integration

Update the booking form submission in `Booking.jsx` to integrate with your booking system:

```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  // Add your booking system integration here
  // Example: redirect to booking page with parameters
  window.location.href = `https://yourbookingsystem.com?checkin=${formData.checkIn}&checkout=${formData.checkOut}&guests=${formData.guests}`;
};
```

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px - 968px
- **Large Desktop**: > 969px

## 🎯 SEO Features

- Semantic HTML5 elements
- Proper heading hierarchy (H1 → H6)
- Meta descriptions and keywords
- Open Graph tags for social sharing
- Optimized page load performance
- Mobile-friendly design

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📞 Contact Information

**Sri Sri Sri Hotel**
- Address: Vijaynagar Colony 2, Raparthi Nagar, Bank Colony, Khammam, Telangana – 507002
- Phone: 090327 21111
- Website: srisrisrihotel.com
- Rating: 4.1/5 (3,190+ Google Reviews)

## 📝 License

© 2026 Sri Sri Sri Hotel. All rights reserved.

## 🙏 Acknowledgments

- Built with React + Vite
- Fonts from Google Fonts (Inter, Outfit)
- Icons: SVG inline icons
- Design: Modern hotel industry best practices

---

**Note**: This is a professional single-page website designed to increase direct bookings and reduce dependency on third-party booking platforms.
