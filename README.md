# OTHEO — Portfolio

Premium portfolio for a video editor, videomaker and motion designer.
React · TypeScript · TailwindCSS v4 · Framer Motion · Lenis smooth scroll.

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build (dist/)
```

## Add a project (the only step you ever need)

Open `src/data/projects.ts` and add an entry:

```ts
{
  title: 'Brand Film — Summer Drop',
  category: 'short-form', // short-form | long-form | vsl | motion-design | videomaking | storymaker
  thumbnail: '/thumbnails/summer-drop.jpg', // file placed in /public/thumbnails
  video: 'https://www.youtube.com/watch?v=XXXXXXXX', // YouTube, Vimeo or /video.mp4
  client: 'Client Name',
  description: 'Fast-paced vertical edit with kinetic type.',
}
```

It appears in the right category automatically. Categories with no
projects show intentional "Coming Soon" slots.

## Personalize

Everything editable lives in `src/data/site.ts`:

- `reelVideo` — drop your demo reel at `public/reel.mp4` and set `'/reel.mp4'`
  to make the hero play it (muted, looped).
- `portrait` — drop a photo at `public/portrait.jpg` and set `'/portrait.jpg'`;
  it renders black & white automatically.
- `email`, `instagram`, stats, services copy, testimonials.

## Structure

```
src/
  data/        projects.ts (work) · site.ts (copy, links, media)
  lib/         scroll.ts (Lenis smooth scrolling)
  components/
    ui/        cursor, magnetic buttons, reveal/text/parallax primitives
    layout/    Navbar, Footer
    sections/  Hero, About, Projects, Services, Testimonials, FinalCTA
```
