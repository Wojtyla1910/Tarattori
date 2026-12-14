# Trattoria Angelino Pasta Wino

A responsive concept website for an Italian restaurant, designed and built independently by Webbly. It is a portfolio project, not the official website of any restaurant.

## Features

- **Fully Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Polish Content**: All visible text is in Polish as requested
- **Modern Animations**: Scroll-triggered animations using AOS library
- **Interactive Elements**:
  - Sticky navigation with mobile hamburger menu
  - Tabbed menu system
  - Gallery lightbox
  - Testimonial slider
  - Reservation form with validation
  - Back-to-top button
- **SEO Friendly**: Semantic HTML5 structure
- **Accessibility**: ARIA labels and proper contrast ratios
- **Performance**: Lazy loading images and optimized assets

## Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom properties (CSS variables), Flexbox, Grid, animations
- **Vanilla JavaScript**: No frameworks, clean and modular code
- **AOS Library**: For scroll animations
- **Font Awesome**: Icons
- **Google Fonts**: Playfair Display and Inter fonts

## File Structure

```
trattoria-angelino/
├── index.html          # Main HTML file
├── styles.css          # All styles with CSS variables
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Color Palette

- Primary: Deep Red (#8B0000)
- Secondary: Olive Green (#556B2F)
- Accent: Gold (#DAA520)
- Light Background: Cream (#F5F5DC)
- Text: Dark Gray (#333333)

## Typography

- Headings: Playfair Display (serif)
- Body: Inter (sans-serif)

## Sections

1. **Navbar**: Sticky navigation with smooth scroll
2. **Hero**: Fullscreen with background image and CTA
3. **About**: Two-column layout with three menu highlights
4. **Menu**: Tabbed interface for different categories
5. **Specials**: Featured dishes with hover effects
6. **Gallery**: Masonry-style grid with lightbox
7. **Reservation**: Styled form with validation
8. **Testimonials**: Auto-playing slider
9. **Contact**: Project information
10. **Footer**: Links and project information

## How to Run

1. Clone or download the files
2. Open `index.html` in a modern web browser
3. For local development, use any static server:
   - Python: `python -m http.server 8000`
   - Node.js: `npx serve`
   - PHP: `php -S localhost:8000`

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Customization

- **Colors**: Modify CSS variables in `:root`
- **Content**: Edit text in `index.html`
- **Images**: Replace URLs in HTML with your own images
- **Menu Items**: Add/remove items in the menu sections
- **Contact Info**: Update in the contact section

## Performance Notes

- Images are loaded from Unsplash (replace with optimized local images for production)
- AOS animations are lightweight and performant
- CSS uses modern features with fallbacks where needed
- JavaScript is vanilla and doesn't require build tools

## License

This is a custom-built website. Feel free to use and modify as needed.