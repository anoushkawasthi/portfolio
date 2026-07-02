# Anoushka Awasthi — Portfolio

Personal portfolio site built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Playful UI, scroll-linked sections, an interactive terminal, project showcase, and a Snake arcade.

## Live demo

Deploy to [Vercel](https://vercel.com) or run locally (see below).

## Tech stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + CSS variables (theme system)
- **Animation:** Framer Motion
- **Contact:** EmailJS
- **Icons:** Lucide React

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Environment variables

Create a `.env.local` file in the project root for the contact form:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

Your EmailJS template should use these variables:

- `{{from_name}}`
- `{{from_email}}`
- `{{message}}`

`.env.local` is gitignored — do not commit API keys.

## Project structure

```
src/
├── app/                 # Next.js app router (layout, page, globals)
├── components/
│   ├── layout/          # Navbar, Footer
│   ├── sections/        # Hero, About, Projects, Experience, Contact, Arcade, …
│   ├── ui/              # Terminal, modals, boot sequence, theme picker, …
│   └── providers/       # Theme & command palette context
├── data/                # Site content (edit these to customize)
│   ├── config.ts        # Profile, bio, socials, availability
│   ├── projects.ts      # Project cards & modal content
│   ├── experience.ts    # Timeline entries
│   ├── skills.ts        # Tech stack
│   └── themes.ts        # Color themes
├── hooks/               # Terminal logic, theme, typing effects
└── lib/                 # Constants, sections metadata, utilities
public/
├── projects/            # Project cover images (SVG)
└── resume.pdf           # Downloadable resume
```

## Customizing content

| File | What to update |
|------|----------------|
| `src/data/config.ts` | Name, bio, email, social links, availability, fun facts |
| `src/data/projects.ts` | Projects, tags, links, descriptions |
| `src/data/experience.ts` | Education & work timeline |
| `src/data/skills.ts` | Skills and proficiency |
| `src/data/themes.ts` | Theme colors and labels |
| `public/resume.pdf` | Your resume PDF |
| `public/projects/*` | Project cover images |

## Features

### Sections

- **Hero** — Intro with identity rotator and constellation background
- **Approach** — Philosophy / how you work
- **About** — Bio, skill facets, “currently into” card, fun-facts ticker
- **Projects** — Filterable grid with `layoutId` modal morph animations
- **Journey** — Vertical experience timeline
- **Connect** — EmailJS contact form + social links
- **Arcade** — Playable Snake game (wide board, high score saved locally)

### Interactive terminal

Open with **Ctrl+M** (mobile: floating `>_` button).

Example commands:

| Command | Description |
|---------|-------------|
| `help` | List commands + quick actions |
| `neofetch` | System-style info card |
| `projects` / `ls` | List projects |
| `open <id>` | Open a project modal |
| `cat <id>` | Project details |
| `random` | Pick a random project |
| `goto <section>` | Scroll to a section |
| `status` / `contact` | Availability & contact info |
| `copy email` | Copy email to clipboard |
| `theme <name>` / `theme next` | Switch color theme |
| `clear` / `exit` | Clear output / close terminal |

Tab completion and clickable command chips are supported.

### Other

- **Command palette** — `Ctrl+K` / `⌘K`
- **7 themes** — midnight, ghost, matrix, rose, ocean, catppuccin, nord
- **Boot sequence** — First-visit intro (skippable, stored in `localStorage`)
- **Scroll scenes** — Parallax-style section transitions
- **Konami code** — Hidden easter egg
- **Reduced motion** — Respects `prefers-reduced-motion`

## Deploy

1. Push the repo to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Add the EmailJS environment variables in the Vercel project settings.
4. Deploy — Next.js works with zero extra config.

## License

Private portfolio project. All rights reserved.

## Author

**Anoushka Awasthi**  
[GitHub](https://github.com/anoushkawasthi) · [LinkedIn](https://www.linkedin.com/in/anoushka-awasthi-a87754247/) · [Email](mailto:awasthinush2580@gmail.com)

Open for internships **Jan – Jun 2027**.
