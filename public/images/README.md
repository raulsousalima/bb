# 📁 Images Folder

This folder contains all images for the Barbara Balduini portfolio website.

## Structure

```
public/images/
├── barbara-portrait.jpg        ← Hero section portrait (dark background, centered)
├── logos/
│   ├── dhauz.svg               ← Client logo
│   ├── fiat.svg                ← Client logo
│   └── [other-clients].svg     ← Other client logos
└── projects/
    ├── project-01.jpg          ← Data-Driven Research & Solutions cover
    ├── project-02.jpg          ← E-Commerce with AI & Smart Retail cover
    └── project-03.jpg          ← Enterprise Design System cover
```

## Image Specs

| File | Dimensions | Format | Notes |
|------|-----------|--------|-------|
| `barbara-portrait.jpg` | 480×460px min | JPG/WebP | Dark background, portrait orientation |
| `logos/*.svg` | Any | SVG | White/light colored for dark bg |
| `projects/*.jpg` | 840×560px min | JPG/WebP | 3:2 ratio, project mockup |

## To replace placeholders

1. Add your image to the correct path above
2. In the component, uncomment the `<Image>` tag and comment/remove the placeholder `<div>`
3. Components to update:
   - `components/Hero.tsx` → `barbara-portrait.jpg`
   - `components/LogoMarquee.tsx` → `logos/` folder
   - `components/SelectedWork.tsx` → `projects/` folder
