# hassandagooner — YarrList Style Pirate Directory

A dark-themed, pirate-styled streaming/directory site inspired by [yarrlist.net](https://yarrlist.net). Features large category cards linking to movies, TV, anime, sports, torrents, games, music, and more.

## Features

- 🏴‍☠️ **Pirate theme** — "Ahoy, Mateys!" banner, gold accents, dark mode
- 🎯 **14 category cards** — Movies, Anime, Sports, TV, Manga, Torrents, Games, Music, eBooks, Comics, Asian Drama, Adult, AdBlockers, VPN
- 🔍 **Search** — Press `/` to focus, `Esc` to clear
- ⭐ **Bookmarks** — Save favorites to localStorage
- 🔗 **Direct links** — Each card opens yarrlist.net category page
- 📱 **Responsive** — 1/2/3/4 column grid
- ⚡ **Static export** — Deploys anywhere (GitHub Pages, Vercel, Netlify, Cloudflare)

## Quick Start

```bash
# Install dependencies
npm install --legacy-peer-deps

# Development
npm run dev

# Production build
npm run build

# Preview static build
npx serve out
```

## Deploy to GitHub Pages (Free)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create ayubabduleh-tt/hassandagooner --public --source=. --remote=origin --push
   ```

2. **Enable GitHub Pages:**
   - Go to repo **Settings → Pages**
   - Source: **"GitHub Actions"**
   - The workflow (`.github/workflows/deploy.yml`) handles everything

3. **Your site will be live at:**
   `https://ayubabduleh-tt.github.io/hassandagooner/`

## Deploy to Vercel

```bash
npx vercel --prod
```

## Deploy to Netlify / Cloudflare Pages

- Connect GitHub repo
- Build command: `npm run build`
- Output directory: `out`

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Pirate theme styles
│   ├── layout.tsx        # Root layout + metadata
│   └── page.tsx          # Entry point
├── components/
│   ├── DirectoryClient.tsx  # Main UI (category grid, search, bookmarks)
│   └── Icons.tsx           # SVG icons
└── data/
    └── resources.ts    # Categories & resources data
```

## Customization

Edit `src/data/resources.ts` to:
- Add/remove categories
- Change icons, colors, descriptions
- Update links

## License

MIT — Free to use and modify.