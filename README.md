# Portfolio Website

A modern, colorful portfolio website built with vanilla HTML, CSS, and JavaScript. This website showcases your projects, skills, and professional information with a beautiful, responsive design.

## Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: CSS animations and transitions for a polished user experience
- **Modern UI**: Colorful gradient backgrounds and modern design elements
- **Interactive Navigation**: Smooth scrolling navigation with active section highlighting
- **Mobile Menu**: Hamburger menu for mobile devices
- **Contact Form**: Client-side form validation
- **Project Showcase**: Grid layout for displaying your projects
- **Skills Section**: Categorized skills display with visual tags

## Sections

1. **Hero Section**: Eye-catching introduction with call-to-action buttons
2. **About Section**: Personal introduction and professional background
3. **Skills Section**: Categorized technical skills
4. **Projects Section**: Grid layout showcasing your projects
5. **Contact Section**: Contact form and social media links

## Getting Started

### Prerequisites

No prerequisites needed! This is a static website that runs entirely in the browser.

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser

That's it! No build process or dependencies required.

### Local Development

For a better development experience, you can use a local server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js:**
```bash
npx http-server
```

**Using PHP:**
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Customization

### Personal Information

1. **Name and Title**: Update the hero section in `index.html`
   - Line ~40: Change "Your Name" to your actual name
   - Line ~41: Update the subtitle

2. **About Section**: Edit the about content in `index.html`
   - Lines ~70-80: Update your personal introduction

3. **Contact Information**: Update contact details in `index.html`
   - Lines ~200-210: Update email, phone, and location

### Projects

Add or modify projects in the Projects section of `index.html`:

```html
<div class="project-card">
    <div class="project-image">
        <div class="project-placeholder">Project Image</div>
    </div>
    <div class="project-content">
        <h3 class="project-title">Your Project Name</h3>
        <p class="project-description">Your project description</p>
        <div class="project-tags">
            <span class="project-tag">Technology</span>
        </div>
        <div class="project-links">
            <a href="#" class="project-link" target="_blank">Live Demo</a>
            <a href="#" class="project-link" target="_blank">GitHub</a>
        </div>
    </div>
</div>
```

### Skills

Update skills in the Skills section of `index.html`. Add or remove skill tags as needed.

### Colors and Styling

Customize colors and styling in `styles.css`:

- **Primary Colors**: Edit CSS variables at the top of `styles.css` (lines 2-15)
- **Gradients**: Modify gradient backgrounds throughout the file
- **Fonts**: Change the Google Fonts import in `index.html` if desired

### Images

Replace placeholder project images by:
1. Adding your project images to an `images` folder
2. Updating the `project-image` div to use an `<img>` tag instead of the placeholder

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

### Netlify

1. Sign up for a free Netlify account
2. Drag and drop your project folder to Netlify
3. Your site will be live instantly!

### GitHub Pages

1. Create a GitHub repository
2. Push your code to the repository
3. Go to Settings > Pages
4. Select your branch and save
5. Your site will be available at `https://yourusername.github.io/repository-name`

### Vercel

1. Sign up for Vercel
2. Import your repository
3. Deploy with one click

## Form Handling

The contact form currently includes client-side validation only. To make it functional, you'll need to:

1. Set up a backend service (e.g., Formspree, EmailJS, or your own server)
2. Update the form submission handler in `script.js` to send data to your service

Example with EmailJS:
```javascript
// Add EmailJS script to HTML
// Update form submission in script.js to use EmailJS API
```

## License

This project is open source and available under the MIT License.

## Credits

- Design inspired by modern portfolio websites
- Fonts: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)
- Icons: SVG icons for social media links

## Support

If you have any questions or need help customizing this portfolio, feel free to open an issue or reach out!

