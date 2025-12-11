# FreeAI - Free Image Generator Landing Page

A beautiful, responsive landing page for a free AI image generation service that embeds Hugging Face's FLUX-2 Dev model.

## Features

- ✨ Modern, clean design with gradient hero section
- 📱 Fully responsive for desktop and mobile
- 🚀 Fast loading with optimized CSS and JavaScript
- 🎨 Embedded Hugging Face FLUX-2 Dev image generator
- 🆓 Emphasizes "forever free" value proposition
- 🌍 International-friendly English content

## Quick Start

1. Open `index.html` in your browser
2. Start generating images immediately - no setup required!

## File Structure

```
/
├── index.html      # Main landing page
├── styles.css      # Styling and responsive design
├── script.js       # Interactive features
└── README.md       # This file
```

## Customization

### Changing Brand Name

1. In `index.html`, update the brand name in the header:
   ```html
   <h1>🎨 YourBrand</h1>
   ```

2. Update the footer brand:
   ```html
   <h3>🎨 YourBrand</h3>
   ```

### Updating Colors

Edit `styles.css`:
- Primary color: Change `#5b21b6` to your brand color
- Gradient colors: Update the hero section gradient

### Adding Your Own Content

- Update meta tags in `index.html` for SEO
- Modify the hero title and description
- Add/remove features in the features section
- Update statistics in the about section

### Embedding a Different Service

Replace the iframe src in `index.html`:
```html
<iframe
    src="YOUR_SERVICE_URL_HERE"
    frameborder="0"
    width="850"
    height="450"
></iframe>
```

## Deployment

### Static Hosting Options

1. **GitHub Pages**
   - Push to GitHub
   - Enable Pages in repository settings
   - Select source branch

2. **Netlify**
   - Drag and drop the folder to Netlify
   - Or connect to your Git repository

3. **Vercel**
   - Connect your Git repository
   - Deploy automatically on push

4. **Firebase Hosting**
   ```bash
   firebase init hosting
   firebase deploy
   ```

5. **Any static hosting**
   - Upload the files directly

### Adding Custom Domain

Update the DNS settings at your hosting provider to point to your chosen platform.

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers

## Performance

- CSS uses modern features like flexbox and grid
- JavaScript is minimal and non-blocking
- Images are optimized (no heavy images used)
- Fonts are loaded from Google Fonts with display=swap

## Analytics (Optional)

To add analytics:

1. Open `script.js`
2. Uncomment and update the analytics tracking code
3. Add your tracking ID

## License

This landing page is free to use and modify. No attribution required.

## Support

If you encounter any issues or need help with customization, feel free to ask!