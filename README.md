# Modern Developer Portfolio

A futuristic, clean personal portfolio built with React, Vite, and TailwindCSS.

## Color Palette

### Primary Colors
- **Electric Blue**: `#3B82F6` - Main brand color, used for CTAs and primary headings
- **Deep Purple**: `#6D28D9` - Secondary accent, used for gradients and borders

### Neutral Base
- **Charcoal Black**: `#111827` - Dark backgrounds
- **Soft White**: `#F9FAFB` - Light backgrounds and text

### Technology-Specific Accents
- **Python**: Yellow `#FACC15`, Teal `#14B8A6`
- **Flutter**: Sky Blue `#38BDF8`, Baby Blue `#E0F2FE`
- **Laravel**: Red `#EF4444`
- **Solidity/JavaScript**: Electric Blue `#3B82F6`, Purple `#6D28D9`
- **Database**: Gray `#6B7280`, Slate `#1E293B`

## Project Structure

```
src/
├── components/
│   ├── Hero.tsx          # Landing section with animated background
│   ├── About.tsx         # About me section
│   ├── TechStack.tsx     # Technology stack grid
│   ├── Projects.tsx      # Featured projects showcase
│   └── Contact.tsx       # Contact form with Netlify Forms
├── App.tsx               # Main app component
├── main.tsx              # App entry point
└── index.css             # Global styles and animations
```

## Features

- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Custom CSS animations for fade-in effects and blob animations
- **Tech Stack Visualization**: Interactive cards for each technology with custom colors
- **Project Showcase**: Clean project cards with hover effects
- **Contact Form**: Integrated with Netlify Forms for easy form submissions
- **Modern UI**: Futuristic design with gradients, glows, and smooth transitions

## Customization

### Update Personal Information

1. **Name & Title**: Edit `src/components/Hero.tsx` - Replace "Your Name" with your actual name
2. **About Section**: Edit `src/components/About.tsx` - Update the biography text
3. **Projects**: Edit `src/components/Projects.tsx` - Add your real projects with links
4. **Contact Info**: Edit `src/components/Contact.tsx` - Update social links and email

### Netlify Form Setup

The contact form is configured for Netlify. To enable it:

1. Add this to your `index.html` (already included):
```html
<form name="contact" netlify netlify-honeypot="bot-field" hidden>
  <input type="text" name="name" />
  <input type="email" name="email" />
  <textarea name="message"></textarea>
</form>
```

2. Deploy to Netlify - forms will work automatically

## Deployment

### Vercel
```bash
npm run build
# Connect your repo to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist folder to Netlify
# Or connect your GitHub repo for automatic deployments
```

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **TypeScript** - Type safety
- **Lucide React** - Icon library

## Design Philosophy

This portfolio follows a **futuristic minimal** aesthetic:
- High contrast with blue and purple accents
- Clean spacing and grid layouts
- Smooth animations and hover effects
- Professional yet stylish for modern tech audiences
- Technology-specific color coding for visual organization

## License

MIT
