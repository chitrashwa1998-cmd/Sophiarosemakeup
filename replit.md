# Makeup Artist Portfolio Website

## Overview
A complete, responsive makeup artist portfolio website built with pure HTML, CSS, and JavaScript. No frameworks, no backend, no external libraries - just clean, modern vanilla code.

**Artist**: Sophia Rose  
**Specializations**: Bridal • Party • Editorial Makeup

## Project Structure
```
├── index.html      - Main HTML structure with all 7 sections
├── style.css       - Complete responsive styling
├── script.js       - Interactive JavaScript features
└── replit.md       - Project documentation
```

## Features Implemented

### 1. Hero Section
- Fullscreen background with makeup imagery
- Artist name and tagline
- Single "View Portfolio" button with smooth scroll
- NO "Book Appointment" button (as required)

### 2. About Me Section
- Professional bio (6 lines)
- Experience details
- Specializations list
- Certifications display

### 3. Services Section
- Card-based layout for 7 services:
  - Bridal Makeup
  - Party Makeup
  - Editorial / Fashion Makeup
  - Photoshoot Makeup
  - Lashes & Extensions
  - Hair Styling
  - Saree Draping
- Hover effects and animations

### 4. Portfolio Gallery
- Categorized gallery with 4 categories:
  - Bridal Gallery
  - Before & After Gallery
  - Editorial/Fashion Gallery
  - Party Makeup Gallery
- Filter buttons for category selection
- Interactive lightbox with:
  - Image preview
  - Navigation arrows
  - Keyboard support (Arrow keys, Escape)
  - Click outside to close

### 5. Before-After Transformation Section
- 3 before-after sliders with pure JavaScript
- Interactive drag-to-compare functionality
- Touch and mouse support
- Each with title and description

### 6. Testimonials Section
- Carousel with 5 client testimonials
- Auto-play every 5 seconds
- Manual navigation (prev/next buttons)
- Dot indicators for direct access
- Client photos and feedback

### 7. Contact Section
- **NO contact form** (as specifically required)
- Displays only contact information:
  - Phone number (clickable tel: link)
  - WhatsApp link
  - Email (clickable mailto: link)
  - City/Location

## Technical Implementation

### Pure JavaScript Features
- **Lightbox Gallery**: Full-screen image viewer with navigation
- **Before-After Sliders**: Interactive comparison sliders
- **Testimonial Carousel**: Auto-rotating testimonials with manual controls
- **Smooth Scrolling**: Navigation with smooth scroll behavior
- **Portfolio Filtering**: Dynamic category filtering with animations
- **Responsive Navigation**: Mobile hamburger menu

### Responsive Design
- **Mobile**: < 480px (single column layouts)
- **Tablet**: 481px - 768px (adapted grid layouts)
- **Desktop**: > 768px (full multi-column layouts)

### Image Sources
All images sourced from Unsplash (free to use):
- Hero background: Makeup brushes
- Portfolio images: Professional makeup shots
- Testimonial avatars: Professional headshots
- Transformation images: Before-after comparisons

## How to Use
1. The website runs on Python's built-in HTTP server
2. All files are static - no build process required
3. Simply open index.html in a browser or run the workflow

## Workflow Configuration
- **Name**: Web Server
- **Command**: `python3 -m http.server 5000`
- **Port**: 5000
- **Type**: Static website (webview)

## Code Quality
- Clean, semantic HTML5
- Modern CSS3 with Flexbox and Grid
- Vanilla ES6+ JavaScript
- Fully commented and organized
- No external dependencies
- Cross-browser compatible

## Recent Changes
- Initial project creation with all 7 required sections
- Implemented all interactive JavaScript features
- Added error checking and validation for DOM queries
- Improved before-after slider with proper initialization
- Enhanced touch event handling with passive options
- Added keyboard navigation for lightbox

## Project Status
✅ All requirements met  
✅ Fully responsive  
✅ All JavaScript features working  
✅ No frameworks or libraries used  
✅ Pure frontend implementation
