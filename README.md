# Gabriel Almeida — Developer Portfolio

Personal portfolio built with **Next.js**, **TypeScript**, and **Tailwind CSS**, designed to showcase full-stack engineering projects with a focus on clean architecture, accessibility, and subtle motion design.

🔗 **Live:** [g-almeida.vercel.app](https://g-almeida.vercel.app)

---

### Highlights & Engineering Decisions

- **Custom Animated SVGs:** Hand-crafted vector illustrations built directly as React components, combining SMIL and Tailwind animations with `prefers-reduced-motion` fallbacks.
- **Responsive & Accessible UI:** Semantic HTML structure, keyboard-friendly navigation, and layout tested across mobile, tablet, and desktop viewports.
- **Performance & SEO:** Static optimization with Next.js App Router, configured metadata, `sitemap.ts`, and `robots.ts` for search engine indexing.
- **Minimalist Dark-First Design:** Consistent color tokens (`surface`, `border`, `text-muted`) paired with warm accent highlights (`#ffa631`, `#f37e1e`, `#c01616`).

---

### Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel

--- 

### Project Structure

```text
src/
├── app/                # Routes, layout, metadata, sitemap & robots
├── assets/images       # Project showcase images
├── components/
│   ├── common/         # Reusable components (Button, ProjectCard, SocialMedias, etc.)
│   ├── icons/          # Defined icons used throghout the design
│   ├── illustrations/  # Custom animated SVG components
│   └── ui/             # Page sections (Header, About, Projects, etc.)
```

---

### Running Locally

```bash
# Clone the repository
git clone [https://github.com/g-almeida12/](https://github.com/g-almeida12/)<repo-name>.git

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```
