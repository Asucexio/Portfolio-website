# Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Features a beautiful design with smooth animations and a mobile-friendly interface.

## Features

- 🎨 Modern and clean design
- 📱 Fully responsive layout
- ✨ Smooth animations and transitions
- 🎯 Smooth scrolling navigation
- 📧 Contact form
- 🌙 Professional color scheme
- ⚡ Fast and lightweight

## Sections

1. **Hero Section** - Introduction with call-to-action buttons
2. **About** - Personal information and statistics
3. **Skills** - Technical skills and technologies
4. **Projects** - Featured projects showcase
5. **Contact** - Contact form and information

## Getting Started

### Prerequisites

No special prerequisites needed! Just a modern web browser.

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No build process required.

### Customization

#### Personal Information

1. **Name and Title**: Edit the hero section in `index.html`
   - Update "Your Name" with your actual name
   - Modify the subtitle to reflect your role

2. **About Section**: Update the about text in `index.html`
   - Replace the placeholder text with your own story
   - Adjust statistics (projects, experience, clients)

3. **Skills**: Modify the skills section
   - Add or remove skill categories
   - Update skill tags to match your expertise

4. **Projects**: Update project cards
   - Replace placeholder projects with your actual work
   - Add project images (replace placeholder divs)
   - Update project links (GitHub, live demo)

5. **Contact Information**: Update contact details
   - Replace email, phone, and location
   - Update social media links

6. **Colors**: Customize the color scheme in `styles.css`
   - Modify CSS variables in the `:root` selector
   - Primary color: `--primary-color`
   - Secondary color: `--secondary-color`

#### Adding Project Images

Replace the placeholder divs in project cards with actual images:

```html
<div class="project-image">
    <img src="path/to/your/image.jpg" alt="Project Name">
    <div class="project-overlay">
        <!-- overlay content -->
    </div>
</div>
```

#### Social Media Links

Update the social media links in:
- Hero section (`.social-links`)
- Footer (`.footer-social`)

Replace `#` with your actual profile URLs.

## File Structure

```
portfolio-website/
│
├── index.html      # Main HTML file
├── styles.css      # All styles and responsive design
├── script.js       # JavaScript for interactivity
└── README.md       # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization Tips

1. **Add Your Photo**: Replace the hero image placeholder with your actual photo
2. **Project Images**: Add screenshots or mockups of your projects
3. **Color Scheme**: Adjust the CSS variables to match your brand
4. **Fonts**: Change the Google Fonts import if you prefer different typography
5. **Icons**: Font Awesome icons are included - customize as needed

## Contact Form

The contact form is currently set up with a simple alert. To make it functional:

1. Set up a backend service (e.g., Formspree, Netlify Forms, or your own API)
2. Update the form action in `index.html`
3. Modify the form submission handler in `script.js`

## License

Feel free to use this portfolio template for your personal website!

## Credits

- Fonts: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)
- Icons: [Font Awesome](https://fontawesome.com/)

---

**Note**: Remember to replace all placeholder content with your actual information before publishing!

