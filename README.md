# Cute Love Letter 💌

A romantic, aesthetic web app built with React + Vite, featuring a slam book style questionnaire with beautiful animations and pastel pink theme.

## Features ✨

- 🎨 Baby pink, pastel theme with soft gradients
- 💖 Floating hearts and falling petals animations
- 🎶 Smooth Framer Motion animations
- 📱 Fully responsive design
- 🎯 Personalized with URL query parameter (?name=YourName)
- 📝 Slam book style questions organized in cute sections
- 🎪 Glassmorphism and soft shadows
- 💕 Custom heart cursor
- 📸 Optional photo upload
- 🚀 Ready for Vercel deployment

## Tech Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool
- **Tailwind CSS v4** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **Google Forms** - Data collection backend

## Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Google Form Setup

1. Create a new Google Form with all the questions from the app
2. Get the form action URL and entry IDs:

**Form Action URL:**
- Go to your Google Form → Get pre-filled link
- Copy the URL up to `?` (before the parameters)
- Example: `https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse`

**Entry IDs:**
- Inspect the form HTML or use browser dev tools
- Find the `name` attributes for each input field
- They look like `entry.123456789`, `entry.987654321`, etc.

### 3. Update Form Submission

In `src/components/Form.jsx`, update these placeholders:

```javascript
// Replace with your Google Form action URL
await fetch('https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse', {
  method: 'POST',
  body: formDataToSend,
  mode: 'no-cors'
});

// Update field mappings with your actual entry IDs
const fieldMappings = {
  favoriteFruit: 'entry.YOUR_ENTRY_ID_1',
  favoriteFastFood: 'entry.YOUR_ENTRY_ID_2',
  // ... map all fields
  cuteMessage: 'entry.YOUR_ENTRY_ID_LAST'
};
```

### 4. Development

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

### 6. Deploy to Vercel

1. Push to GitHub
2. Connect to Vercel
3. Deploy!

The app is already configured for Vercel deployment.

## Usage

- Access the app: `/?name=Ananya`
- Fill out the cute questionnaire
- Data gets submitted to your Google Form

## Questions Structure

The app includes these sections:
- 🍓 Food & Taste
- 🎶 Music & Movies
- 💖 Personal & Cute
- 🥺 About Us
- 🌸 Fun & Random
- 💌 Final (with photo upload)

## Customization

- Colors: Update Tailwind classes in components
- Questions: Modify the `sections` array in `Form.jsx`
- Animations: Adjust Framer Motion properties
- Background: Update `BackgroundAnimations.jsx`

## Social Sharing Setup

### 1. **Open Graph Image**
- Convert `public/og-image.svg` to PNG (1200x630 recommended)
- Save as `public/og-image.png`
- Or use an online SVG to PNG converter
- Update the meta tags in `index.html` if needed

### 2. **Update Domain**
- Replace `https://your-domain.com` in `index.html` with your actual domain
- This ensures proper social sharing links

### 3. **Test Sharing**
- Use tools like [Open Graph Preview](https://www.opengraph.xyz/) to test
- Share on social media to see the preview

Made with 💖 for someone special!
