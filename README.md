# Advocate Amlaan Kumar Singh — Advocate Website

A professional, BCI-compliant legal chamber website built with Next.js, TypeScript, and Tailwind CSS.

## ⚖️ Bar Council of India Compliance

This website strictly complies with the Bar Council of India (BCI) rules on professional conduct:
- **No advertising or solicitation** — The website is purely informational
- **No promotional language** — All content uses formal, institutional tone
- **Mandatory disclaimer gateway** — Users must acknowledge the BCI disclaimer before accessing the site
- **No success claims** — No case outcomes, client names, or guarantees are displayed
- **Passive discoverability only** — SEO is limited to the advocate's name, location, and jurisdiction

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 15** (App Router) | React framework with SSR/SSG |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **Markdown** | Content management for articles |
| **gray-matter + remark** | Markdown parsing |
| **Formspree** | Free contact form handling |
| **Vercel** | Free deployment |

## 📁 Project Structure

```
├── app/                      # Next.js App Router pages
│   ├── layout.tsx            # Root layout with Navbar, Footer, Disclaimer
│   ├── page.tsx              # Home page
│   ├── about/                # About the Advocate
│   ├── chambers/             # Firm Profile
│   ├── contact/              # Contact Information
│   ├── courts/               # Courts of Practice
│   ├── disclaimer/           # Disclaimer page
│   ├── engagements/          # Professional Engagements
│   ├── internships/          # Internships & Careers
│   ├── knowledge-hub/        # Knowledge Hub (articles listing)
│   │   └── [slug]/           # Dynamic article pages
│   ├── practice-areas/       # Practice Areas + Nature of Matters
│   ├── privacy-policy/       # Privacy Policy
│   ├── pro-bono/             # Pro Bono Work
│   ├── team/                 # Team & Associates
│   └── terms-of-use/        # Terms of Use
├── components/               # Reusable UI components
│   ├── ArticleCard.tsx
│   ├── DisclaimerGateway.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── PracticeAreaCard.tsx
│   ├── ProfileCard.tsx
│   └── SectionLayout.tsx
├── content/
│   └── articles/             # Markdown articles for Knowledge Hub
├── lib/
│   ├── articles.ts           # Markdown article utilities
│   └── site-config.ts        # Centralized site configuration
├── public/
│   ├── images/               # Placeholder for images
│   └── favicon.svg
└── Configuration files
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17 or later — [Download](https://nodejs.org/)
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Advocate

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

## 📝 Content Management

### Editing Site Information

All advocate and chamber details are in **`lib/site-config.ts`**. Edit this single file to update:
- Advocate name, enrollment, qualifications
- Chamber details
- Contact information
- Practice areas
- Courts of practice
- Team members
- Professional engagements
- Pro bono activities

### Adding Knowledge Hub Articles

1. Create a `.md` file in `content/articles/`
2. Add frontmatter:

```markdown
---
title: "Article Title"
date: "2026-01-15"
category: "Legal Insights"
excerpt: "Brief description of the article."
author: "Adv. Name"
---

Article content in Markdown...
```

3. Articles are automatically rendered and listed on the Knowledge Hub page.

### Contact Form Setup

The contact form uses [Formspree](https://formspree.io/). To activate:

1. Create a free account at formspree.io
2. Create a new form and get the form ID
3. Replace `YOUR_FORM_ID` in:
   - `app/contact/page.tsx`
   - `app/internships/page.tsx`

### Adding Images

1. Place professional photographs in `public/images/`
2. Update image paths in `lib/site-config.ts`
3. Use the Next.js `<Image>` component for optimized loading

## 🌐 Deployment on Vercel (Free)

### One-Click Deploy

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import the GitHub repository
4. Deploy — Vercel auto-detects Next.js

### Manual Deploy

```bash
npm install -g vercel
vercel
```

### Environment Variables

No environment variables are required for the basic setup. If using Formspree, the form ID is embedded directly in the code.

## 🎨 Design System

| Element | Value |
|---|---|
| Primary Color | Navy (`#1a2847`) |
| Accent Color | Beige/Gold (`#d4a84a`) |
| Text Color | Charcoal (`#333333`) |
| Background | White / Light Navy |
| Heading Font | Georgia (serif) |
| Body Font | Inter / System sans-serif |

## 🔮 Future Scalability

- **CMS Integration**: Can be connected to Contentful, Sanity, or Strapi
- **Multi-language**: Structure supports i18n for Hindi/regional languages
- **Blog RSS Feed**: Add RSS generation for Knowledge Hub
- **Dark Mode**: Tailwind dark mode classes can be added
- **Analytics**: Add privacy-respecting analytics (Plausible, Umami)
- **PDF Resources**: Add downloadable legal resources section

## 📄 License

All content and code are proprietary to the chamber. The code structure may be reused with appropriate modifications.

---

*This website is maintained for informational purposes only and does not constitute advertising or solicitation under the Bar Council of India Rules.*
