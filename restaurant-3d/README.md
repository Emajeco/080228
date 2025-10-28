# Savoria - 3D Restaurant Website

A beautiful, modern restaurant website featuring stunning 3D animations powered by Three.js.

## Features

- **Home Page**: Elegant hero section with floating 3D geometric shapes, ambient particles, and smooth animations
- **Menu Page**: Interactive menu with 3D centerpiece, floating food-inspired shapes, and hover effects
- **Responsive Design**: Works seamlessly across all device sizes
- **3D Effects**: 
  - Rotating geometric shapes (toruses, octahedrons, spheres)
  - Particle systems for ambient atmosphere
  - Mouse-tracking camera movements
  - Scroll-based animations
  - Interactive hover effects

## Technologies Used

- HTML5
- CSS3 (with custom properties and animations)
- JavaScript (ES6 modules)
- Three.js (3D graphics library)
- Google Fonts (Playfair Display & Poppins)

## File Structure

```
restaurant-3d/
├── index.html          # Home page
├── menu.html           # Menu page
├── styles.css          # Global styles
├── home-3d.js          # Three.js scene for home page
├── menu-3d.js          # Three.js scene for menu page
├── package.json        # Node.js dependencies
└── node_modules/       # Dependencies (Three.js)
```

## How to View

### Option 1: Direct File Opening
Simply open `index.html` in a modern web browser that supports ES6 modules.

### Option 2: Local Server (Recommended)
Due to ES6 module restrictions, it's recommended to use a local server:

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## Design Highlights

- **Color Palette**: Warm, elegant tones (gold #d4a574, cream #f4e4d7, dark brown #2c2416)
- **Typography**: Playfair Display for headings, Poppins for body text
- **3D Elements**: Metallic materials with varying opacity for depth
- **Animations**: Smooth transitions and floating effects
- **User Experience**: Mouse-interactive camera, scroll animations, hover effects

## Browser Compatibility

Works best in modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Credits

Created with Three.js for stunning 3D graphics and modern web technologies.
