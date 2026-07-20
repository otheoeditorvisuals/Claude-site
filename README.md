# OTHEO — Portfólio

Portfólio premium de um video editor, videomaker e motion designer.
React · TypeScript · TailwindCSS v4 · Framer Motion · rolagem suave com Lenis.

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento local
npm run build    # build de produção (dist/)
```

## Adicionar um projeto (o único passo necessário)

Abra `src/data/projects.ts` e adicione uma entrada:

```ts
{
  title: 'Filme de Marca — Lançamento de Verão',
  category: 'short-form', // short-form | long-form | vsl | motion-design | videomaking | storymaker
  thumbnail: '/thumbnails/lancamento-verao.jpg', // arquivo colocado em /public/thumbnails
  video: 'https://www.youtube.com/watch?v=XXXXXXXX', // YouTube, Vimeo ou /video.mp4
  client: 'Nome do Cliente',
  description: 'Edição vertical acelerada com tipografia cinética.',
}
```

O projeto aparece automaticamente na categoria certa. Categorias sem
projetos exibem slots intencionais de "Em Breve".

## Personalizar

Tudo que é editável fica em `src/data/site.ts`:

- `reelVideo` — coloque seu demo reel em `public/reel.mp4` e defina `'/reel.mp4'`
  para o hero reproduzi-lo (mudo, em loop).
- `portrait` — coloque uma foto em `public/portrait.jpg` e defina `'/portrait.jpg'`;
  ela é renderizada em preto e branco automaticamente.
- `email`, `instagram`, estatísticas, textos dos serviços, depoimentos.

## Estrutura

```
src/
  data/        projects.ts (trabalhos) · site.ts (textos, links, mídia)
  lib/         scroll.ts (rolagem suave com Lenis)
  components/
    ui/        cursor, botões magnéticos, primitivos de reveal/texto/parallax
    layout/    Navbar, Footer
    sections/  Hero, About, Projects, Services, Testimonials, FinalCTA
```
