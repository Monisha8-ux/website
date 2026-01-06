# Monisha Sharma - Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Showcases projects, skills, and contact information for a Data Scientist and Machine Learning professional.

## 🌐 Live Demo

Open `index.html` in your browser to view the website locally.

## 📁 Project Structure

```
portfolio/
├── index.html           # Home page with hero section
├── about.html          # About page with skills
├── portfolio.html      # Projects/Portfolio page
├── contact.html        # Contact page with form
├── styles.css          # All CSS styling
├── script.js           # JavaScript interactions
├── projects.js         # Project data loading
├── projects.json       # Project data
├── assets/             # Images and media
│   └── manu1.png       # Profile avatar
└── README.md           # This file
```

## 🎨 Features

### Navigation
- **Responsive Navigation Bar** - Sticky header with smooth navigation links
- **Mobile Menu Toggle** - Hamburger menu for mobile devices
- **Active Link Highlighting** - Current page is highlighted in green
- **Logo** - Circular "MS" badge in top-left corner

### Pages

1. **Home (index.html)**
   - Hero section with profile introduction
   - Profile avatar image (circular)
   - Call-to-action button ("Hire Me")
   - Professional introduction

2. **About (about.html)**
   - Professional background
   - Skills grid with 4 main skill areas
   - Experience overview
   - Career highlights

3. **Portfolio (portfolio.html)**
   - Showcase of projects
   - Project cards with images, descriptions, and links
   - Auto-loaded from `projects.json`
   - Hover animations

4. **Contact (contact.html)**
   - Contact information section
   - Email, Phone, Location, College details
   - Social media links with SVG icons
   - LinkedIn and GitHub profile links
   - Contact form (connected to Formspree)

## 🎯 Design Details

### Colors
- **Primary Green**: `#00f5a0` - Used for highlights, buttons, and accents
- **Dark Background**: `#1f1f1f` - Main background color
- **Card Background**: `#2e2e2e` - For content cards
- **Text**: `#fff` and `#ccc` - For readability

### Typography
- **Font Family**: Poppins (imported from Google Fonts)
- **Font Sizes**: 
  - Hero H1: 72px
  - Section H2: 32px
  - Responsive sizing for mobile

### Components

#### Buttons
```html
<!-- Primary Button -->
<a class="btn primary" href="#">Action</a>

<!-- Contact CTA Button -->
<a class="contact-cta" href="contact.html">Contact Me</a>
```

#### Cards
- Project cards with hover animations (translateY)
- Skill cards with left border highlight
- Contact info cards

### Responsive Design
- **Desktop**: Full layout with multi-column grids
- **Tablet (768px)**: 2-column grids, adjusted spacing
- **Mobile (680px)**: 1-column layout, hidden navigation (hamburger menu)

## 📱 Mobile Features

- Hamburger menu toggle for smaller screens
- Stacked layouts on mobile
- Touch-friendly button sizes
- Full-width responsive images

## 🔧 Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox and grid
- **Vanilla JavaScript** - No dependencies
- **Formspree** - Form handling and email service

## 🚀 Quick Start

1. **Clone/Download** the project files
2. **Place avatar image** at `assets/manu1.png` (or update the image source in `index.html`)
3. **Open in Browser**: Double-click `index.html` or open with a local server
4. **Update Contact Form**: Replace Formspree email in `contact.html` with your own

## 📝 File Descriptions

### index.html
Main landing page with hero section, profile introduction, and call-to-action.

### about.html
Details professional background, skills, and experience with a 2-column skills grid.

### portfolio.html
Displays projects loaded from `projects.json`. Project cards include images, titles, descriptions, and action links.

### contact.html
Contact information section with:
- Email and phone links
- Location with Google Maps link
- College information
- Social media icons (LinkedIn, GitHub)
- Contact form with Formspree integration

### styles.css
Comprehensive stylesheet with:
- Global styles and CSS variables
- Layout components (header, nav, hero, sections)
- Card and grid components
- Form styling
- Social icons styling
- Responsive media queries
- Animations and transitions

### script.js
JavaScript for:
- Mobile navigation toggle
- Smooth scrolling
- Navigation highlighting

### projects.js
Loads project data from `projects.json` and dynamically renders project cards on the portfolio page.

### projects.json
JSON file containing project data with:
- Project title
- Description
- Image URL
- Links (GitHub, Live Demo, etc.)

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Green | `#00f5a0` | Buttons, highlights, links |
| Dark Background | `#1f1f1f` | Main background |
| Card Background | `#2e2e2e` | Content cards |
| Light Text | `#ffffff` | Headings |
| Muted Text | `#cccccc` | Body text |

## 📞 Contact Integration

The contact form uses **Formspree** for email handling:
- Form endpoint: `https://formspree.io/f/xrebwnrz`
- Emails are sent to the configured address
- Update the form action with your own Formspree email ID

## 🔗 Social Links

Currently configured for:
- **LinkedIn**: https://www.linkedin.com/in/monisha-sharma-019343261
- **GitHub**: https://github.com/Monisha8-ux

Update these URLs in `contact.html` with your own profiles.

## 📸 Image Setup

Place your profile image at `assets/manu1.png` (or update the path in `index.html`).

Recommended specifications:
- Format: PNG or JPG
- Dimensions: Square (at least 400x400px)
- Size: Optimized for web (< 500KB)

## 🛠️ Customization

### Change Logo
Edit the `<a class="logo">` text in all HTML files:
```html
<a class="logo" href="index.html">MS</a>
```

### Update Profile Info
Edit the hero section in `index.html`:
- Name
- Role/Title
- Description
- Avatar image path

### Modify Color Scheme
Update the color hex values in `styles.css`:
```css
--teal: #00f5a0;  /* Primary accent color */
```

### Add Projects
Add project data to `projects.json` following the existing format.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ✅ Performance Tips

- Images are optimized with `object-fit` for responsive display
- CSS is minimized and organized
- JavaScript is vanilla (no jQuery or heavy libraries)
- Load time is fast (static HTML/CSS/JS only)

## 🚦 Getting Started Checklist

- [ ] Update profile image in `assets/` folder
- [ ] Update name and title in all pages
- [ ] Configure Formspree email for contact form
- [ ] Update LinkedIn and GitHub profile URLs
- [ ] Add projects to `projects.json`
- [ ] Test on mobile devices
- [ ] Deploy to hosting (GitHub Pages, Vercel, Netlify, etc.)

## 📦 Deployment Options

- **GitHub Pages**: Free, easy, supports custom domains
- **Netlify**: Fast deployment, form handling included
- **Vercel**: Excellent performance, seamless integration
- **Traditional Hosting**: Any static HTML/CSS/JS host

## 📄 License

This portfolio template is free to use and customize for personal or professional projects.

## 👨‍💻 Created By

Monisha Sharma - Data Scientist & Machine Learning Enthusiast

---

**Last Updated**: January 2026

For questions or customization help, refer to the individual file comments in the source code.
