# Public Assets

## How to Add Your Profile Image

1. **Add your image file here** (in the `public` folder)
   - Name it: `profile.jpg` or `profile.png`
   - Recommended size: 300x300 pixels or larger (square format works best)

2. **Update the image source** in `src/components/SimpleHero.jsx`
   - Change the `src` attribute from the placeholder to: `"/profile.jpg"`

3. **Example:**
   ```jsx
   <img 
     src="/profile.jpg"  // <-- Your image file name
     alt="Varshith Pulluri"
     // ... rest of the styling
   />
   ```

## Other Assets You Can Add Here:
- Resume PDF: `resume.pdf`
- Project screenshots: `project1.jpg`, `project2.jpg`, etc.
- Icons or logos
- Any other static files

**Note:** Files in the `public` folder are served directly and can be accessed with a `/` prefix.