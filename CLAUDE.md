# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is **itshaman.io**, a Nuxt.js-based website project configured for deployment to GitHub Pages.

## Development Commands

The project uses Bun as the package manager. Common commands:

```bash
# Install dependencies
bun install

# Run development server
bun run dev

# Build for production
bun run build

# Generate static site (for GitHub Pages)
bun run generate

# Preview production build
bun run preview
```

## Deployment

The project is configured for automatic deployment to GitHub Pages via GitHub Actions:
- Workflow: `.github/workflows/nuxtjs.yml`
- Triggers: Pushes to `main` branch or manual workflow dispatch
- Build output: `./.output/public` directory
- Uses Bun for package management and builds
- Static site generation is used for GitHub Pages compatibility
- Base URL is configured as `/itshaman.io/` for GitHub Pages subdirectory deployment

## Architecture

This is a minimal Nuxt 3 project with a single-page application:
- `app.vue` - Main application entry point (single page)
- `nuxt.config.ts` - Nuxt configuration
- `.nuxt/` - Generated build artifacts
- `.output/` - Production build output

## Design

The landing page features:
- Pure black background (#000)
- White glowing text with pulsing animation
- Letter-by-letter fade-in animation for "itshaman.io"
- Floating particle effects with random positioning
- Fully responsive design with clamp-based font sizing
- Minimalistic "coming soon" subtitle
- Smooth CSS animations and text shadows for glowing effects

## Notes

- The project uses Bun as the package manager
- The baseURL is set to `/itshaman.io/` for GitHub Pages repository deployment
- SSR is enabled but the site is statically generated for deployment
