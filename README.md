# Dynamic Portfolio

A modern, responsive portfolio website built with React, Vite, and Framer Motion.

## Features

- 🎨 **Modern Design** - Clean, professional layout with smooth animations
- 🌙 **Dark/Light Mode** - Toggle between themes with smooth transitions
- 📱 **Fully Responsive** - Looks great on all devices
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎭 **Smooth Animations** - Powered by Framer Motion
- 🎯 **Interactive Elements** - Engaging user experience with hover effects
- 📧 **Contact Form** - Functional contact form with validation
- 🎪 **Particle Background** - Dynamic animated background

## Sections

- **Hero** - Eye-catching introduction with animated elements
- **About** - Personal information and journey
- **Skills** - Technical skills with animated progress bars
- **Projects** - Showcase of featured and other projects
- **Contact** - Contact form and information

## Technologies Used

- React 18
- Vite
- Framer Motion (animations)
- React Icons
- React Intersection Observer
- CSS3 with custom properties
- Modern JavaScript (ES6+)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## Customization

### Personal Information
Update the following files with your information:
- `src/components/Hero.jsx` - Name, title, description, and social links
- `src/components/About.jsx` - Personal story and stats
- `src/components/Contact.jsx` - Contact information
- `src/components/Footer.jsx` - Footer details

### Projects
Edit `src/components/Projects.jsx` to add your own projects:
- Replace placeholder images with your project screenshots
- Update project descriptions and technologies
- Add your GitHub and live demo links

### Skills
Modify `src/components/Skills.jsx` to reflect your skill set:
- Update skill categories and levels
- Add or remove technologies
- Customize progress bar colors

### Styling
- Colors and themes are defined in `src/index.css` using CSS custom properties
- Component-specific styles are in their respective files
- The design system uses a consistent color palette and spacing

### Images
Replace placeholder images with your own:
- Profile picture in Hero section
- Project screenshots
- Add your resume PDF to the public folder

## Deployment

This portfolio can be deployed to various platforms:

- **Vercel**: Connect your GitHub repo for automatic deployments
- **Netlify**: Drag and drop the build folder or connect via Git
- **GitHub Pages**: Use GitHub Actions for automated deployment
- **Firebase Hosting**: Deploy with Firebase CLI

## Performance Tips

- Optimize images (use WebP format when possible)
- Lazy load images for better performance
- Consider using a CDN for assets
- Enable gzip compression on your server

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ and lots of coffee ☕