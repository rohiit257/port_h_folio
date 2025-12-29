# Portfolio Website

A minimalist single-page portfolio website built with Next.js, React, and Framer Motion.

## Features

- ✨ Minimalist and clean design
- 🎨 Light cherry red (#FFB3BA) and white color scheme
- 📱 Fully responsive design
- 🎭 Smooth animations with Framer Motion
- ⚡ Fast loading and optimized
- ♿ Accessible and semantic HTML

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Customization

### Update Personal Information

Edit `app/page.tsx` to update:
- Name and title in the header
- About section text
- Skills list
- Project descriptions
- Contact information (email, GitHub, LinkedIn)

### Update Metadata

Edit `app/layout.tsx` to update SEO metadata including title, description, and keywords.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **Framer Motion** - Animation library
- **TypeScript** - Type safety
- **CSS Modules** - Scoped styling

## Project Structure

```
HPORT/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main portfolio page
│   ├── page.module.css     # Styles for the portfolio
│   └── globals.css         # Global styles
├── package.json
├── next.config.js
└── tsconfig.json
```

## License

This project is open source and available for personal use.

