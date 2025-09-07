# Beautiful Multilingual Clove Spice Website Plan for Magasin Moustoifa SARL

## Overview
Create a stunning multilingual static website using Astro with beautiful curves, smooth animations, modern design, gallery functionality, and best practice internationalization.

## Technical Stack & Dependencies
- **Framework**: Astro (already set up)
- **Required Libraries to Install**:
  - `@astrojs/tailwind` - Tailwind CSS integration 
  - `tailwindcss` - CSS framework
  - `@tailwindcss/forms` - Enhanced form styling
  - `@astrojs/sitemap` - SEO sitemap generation
  - `astro-icon` - Icon system
  - `@astrojs/image` - Image optimization (built into Astro 3+)
  - `astro-i18n` - Internationalization support

## Site Structure (Multi-language) - Following Astro i18n Best Practices

### Languages Supported
- **French** (fr) - Primary language for Comoros (default locale)
- **English** (en) - International business  
- **Arabic** (ar) - Local Comorian language option

### URL Structure (prefixDefaultLocale: true)
- `/fr/` - French home (default)
- `/en/` - English home
- `/ar/` - Arabic home
- `/fr/gallery`, `/en/gallery`, `/ar/gallery` - Gallery pages
- `/fr/contact`, `/en/contact`, `/ar/contact` - Contact pages

### 1. Home Page (All Languages)
- **Hero Section**: Curved overlays, animated floating clove particles, elegant typography
- **About Section**: 8+ years experience highlights, quality badges (zero pesticide, 10% moisture)
- **Products Preview**: Interactive cards for clove spice and clove stems with hover animations
- **Export Services**: Process flow with animated steps, local/international supply highlights  
- **Quick Contact**: Brief contact info linking to dedicated contact page

### 2. Gallery Page (Dedicated Image Gallery)
- **Optimized Image Display**: Using Astro's `<Image />` and `<Picture />` components
- **Gallery Features**:
  - Masonry or grid layout for high-quality images
  - Clove harvesting, drying, sorting, packaging process photos
  - Company facilities and Comoros landscapes
  - Lightbox functionality with smooth transitions
  - Lazy loading and responsive image optimization
- **Performance**: Multiple formats (AVIF, WebP, JPG) with proper fallbacks

### 3. Contact Page (Dedicated Contact Forms)
- **Multilingual Forms**: Language-specific validation and labels
- **Contact Information**:
  - Phone: +269 349 25 11 / +269 321 25 82 / +269 422 59 21
  - Hours: Monday-Saturday 08:30AM - 05:00PM
  - Location: Koki, Anjouan, Comoros Islands
- **Interactive Elements**: Smooth form animations and micro-interactions

## Internationalization Best Practices (Following Astro Docs)

### Configuration Structure
```js
// astro.config.mjs
i18n: {
  locales: ["fr", "en", "ar"],
  defaultLocale: "fr",
  routing: {
    prefixDefaultLocale: true,
    redirectToDefaultLocale: false
  },
  fallback: {
    ar: "fr",
    en: "fr"  
  }
}
```

### File Structure
```
src/pages/
├── fr/
│   ├── index.astro
│   ├── gallery/
│   │   └── index.astro
│   └── contact/
│       └── index.astro
├── en/
│   ├── index.astro
│   ├── gallery/
│   │   └── index.astro
│   └── contact/
│       └── index.astro
└── ar/
    ├── index.astro
    ├── gallery/
    │   └── index.astro
    └── contact/
        └── index.astro
```

### Translation System
- Use Astro's `getRelativeLocaleUrl()` helper for navigation
- Store translations in JSON files or frontmatter
- Language switcher component in navigation
- Proper `hreflang` tags for SEO

## Image Optimization Strategy (Best Practices)

### Gallery Images
- **Storage**: Local images in `src/assets/gallery/` for Astro processing
- **Components**: Use `<Image />` for single images, `<Picture />` for multiple formats
- **Formats**: Generate AVIF, WebP, and JPG with automatic fallbacks
- **Responsive**: Multiple sizes with `srcset` for different screen densities
- **Loading**: Lazy loading with intersection observer
- **Performance**: Optimized dimensions and quality settings

### Hero and Section Images  
- Clove-themed background images with curved overlays
- Floating particle animations (CSS-only for performance)
- Responsive hero images for mobile/desktop

## Design & Animation Features

### Curved Sections
- CSS `clip-path` and SVG curves between sections
- Smooth transitions and hover effects
- Beautiful dividers with clove-inspired shapes

### Animation Strategy
- **Scroll Animations**: Intersection Observer API for fade-in, slide-up effects
- **Micro-interactions**: Button hovers, card transforms, form focus states  
- **Performance**: CSS-only animations where possible, minimal JS
- **Loading States**: Smooth page transitions and image loading

### Color Palette
- **Primary**: Rich browns and golds (clove-inspired)
- **Secondary**: Ocean blues (Comoros islands)
- **Accent**: Fresh greens (natural/organic)
- **Gradients**: Elegant color transitions for depth

## Footer & Branding
- Elegant curved top border across all pages/languages
- **Copyright**: "© 2024 Magasin Moustoifa SARL. Created by OmarSfot"
- Multilingual navigation and social links
- Language-appropriate text direction (RTL support for Arabic)

## SEO & Performance
- Sitemap generation with `@astrojs/sitemap` and i18n support
- Proper `hreflang` tags for multilingual SEO
- Image optimization with multiple formats
- Fast loading with Astro's static generation
- Mobile-first responsive design

## Implementation Steps
1. **Dependencies**: Install Tailwind, i18n, image optimization, and form libraries
2. **I18n Configuration**: Set up multilingual routing and translation system  
3. **Layout Structure**: Create base layout with language switcher and navigation
4. **Home Pages**: Build multilingual hero, about, products sections with animations
5. **Gallery System**: Implement optimized image gallery with lightbox functionality
6. **Contact Pages**: Create multilingual contact forms with validation
7. **Footer**: Add multilingual footer with OmarSfot copyright credit
8. **Animations**: Polish scroll-triggered animations and micro-interactions
9. **Testing**: Verify all languages, image optimization, and mobile responsiveness
10. **Performance**: Optimize loading times and test across devices