# GitHub Pages Deployment Guide

This website is configured for deployment to GitHub Pages using GitHub Actions.

## Setup Steps

### 1. Create GitHub Repository

1. Create a new repository on GitHub named `comorosclovespice.github.io`
2. Push your code to the repository:

```bash
git remote add origin https://github.com/comorosclovespice/comorosclovespice.github.io.git
git branch -M main
git push -u origin main
```

### 2. Enable GitHub Pages

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. The workflow will automatically deploy your site when you push to `main`

### 3. Access Your Site

Once deployed, your site will be available at:
```
https://comorosclovespice.github.io/
```

## Build Process

- The site builds automatically on every push to `main`
- Build logs are visible in the **Actions** tab of your repository
- The site supports multiple languages: French (default), English, and Arabic

## Manual Build

To test the build locally:

```bash
# Install dependencies
pnpm install

# Build the site
pnpm run build

# Preview the build
pnpm run preview
```

## Features Included

✅ **Multilingual Support** - French, English, Arabic  
✅ **Responsive Design** - Mobile-first approach  
✅ **SEO Optimized** - Sitemap, hreflang tags  
✅ **Image Optimization** - Astro Image component  
✅ **Performance** - Static site generation  
✅ **Animations** - Scroll animations and particles  

## Troubleshooting

### Build Failures
- Check the **Actions** tab for build logs
- Ensure all dependencies are in `package.json`
- Verify image URLs are accessible

### Routing Issues
- All routes are at the root level
- French is the default locale with prefix: `/fr/`
- Root redirects to French: `/` → `/fr/`

### Custom Domain (Optional)
To use a custom domain:
1. Add a `CNAME` file to the `public/` directory with your domain
2. Update the `site` property in `astro.config.mjs`
3. Configure DNS settings with your domain provider