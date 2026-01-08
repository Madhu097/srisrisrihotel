# Quick Setup Guide - Sri Sri Sri Hotel Website

## ✅ What's Been Created

A complete, professional single-page website for Sri Sri Sri Hotel with:

- ✨ Modern React + Vite application
- 🎨 Brand colors: Red (#E60D12), Dark (#1F2320), White (#FFFFFF)
- 📱 Fully responsive design
- 🎭 Smooth scroll animations
- 🔍 SEO optimized
- 💼 Professional UI/UX

## 🚀 Quick Start (3 Steps)

### 1. Open Terminal in Project Folder
```bash
cd "c:\Users\kuruv\OneDrive\Desktop\srisri hotel\hotel-website"
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Visit: `http://localhost:5173`

## 📝 Next Steps for Production

### A. Add Real Images

**Current Status**: Placeholders are used
**Action Needed**: Replace with actual hotel photos

1. Add images to `public` folder:
   - `hero-bg.jpg` (1920x1080px)
   - `hotel-exterior.jpg`
   - `room-standard.jpg`, `room-deluxe.jpg`, etc.
   - `restaurant.jpg`
   - `lobby.jpg`

2. Update image sources in components:
   - `Hero.jsx` - Line ~30
   - `About.jsx` - Line ~60
   - `Rooms.jsx` - Line ~80
   - `Dining.jsx` - Line ~40
   - `Gallery.jsx` - Line ~20

### B. Integrate Google Maps

**Current Status**: Placeholder shown
**Action Needed**: Add Google Maps embed

1. Go to [Google Maps](https://www.google.com/maps)
2. Search for "Sri Sri Sri Hotel Khammam"
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace placeholder in `src/components/Location.jsx` (around line 60)

### C. Connect Booking System

**Current Status**: Form redirects to srisrisrihotel.com
**Action Needed**: Integrate with your booking engine

Edit `src/components/Booking.jsx` (line ~25):

```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  // Option 1: Redirect to booking page with parameters
  const params = new URLSearchParams({
    checkin: formData.checkIn,
    checkout: formData.checkOut,
    guests: formData.guests
  });
  window.location.href = `https://yourbookingsystem.com?${params}`;
  
  // Option 2: API integration
  // fetch('/api/booking', { method: 'POST', body: JSON.stringify(formData) })
};
```

### D. Update Contact Links

Verify these links work correctly:
- Phone: `tel:09032721111` (Contact.jsx, Footer.jsx)
- Website: `https://srisrisrihotel.com` (multiple files)
- Google Reviews link (Reviews.jsx)

## 🏗️ Build for Production

When ready to deploy:

```bash
# Create production build
npm run build

# Test production build locally
npm run preview
```

The `dist` folder will contain all files ready for deployment.

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Free)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy (automatic)

### Option 2: Netlify (Free)
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Import your repository
4. Deploy

### Option 3: Traditional Hosting
1. Run `npm run build`
2. Upload `dist` folder contents to your web server
3. Point domain to the folder

## 📋 Checklist Before Going Live

- [ ] Replace all image placeholders with real photos
- [ ] Add Google Maps embed
- [ ] Connect booking system
- [ ] Test all links (phone, email, website)
- [ ] Test on mobile devices
- [ ] Test booking form
- [ ] Verify Google Reviews integration
- [ ] Update meta tags if needed (index.html)
- [ ] Test page load speed
- [ ] Check browser compatibility

## 🎨 Customization Tips

### Change Colors
Edit `src/index.css` (lines 8-12):
```css
--color-primary: #E60D12;  /* Your brand red */
--color-dark: #1F2320;     /* Dark background */
```

### Modify Content
All text content is in the component files:
- `src/components/Hero.jsx` - Hero text
- `src/components/About.jsx` - About text
- `src/components/Rooms.jsx` - Room descriptions
- etc.

### Add/Remove Sections
Edit `src/App.jsx` to add or remove sections.

## 🆘 Troubleshooting

### Server won't start
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Changes not showing
- Hard refresh: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache

### Build errors
- Check console for specific errors
- Ensure all imports are correct
- Verify all image paths exist

## 📞 Support

For technical questions about the website code:
- Check README.md for detailed documentation
- Review component files for inline comments
- Test in development mode first (`npm run dev`)

---

**Website is ready to use!** Just add your real images and connect your booking system. 🎉
