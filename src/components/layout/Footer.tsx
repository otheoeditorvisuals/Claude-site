import { site } from '../../data/site'

/** Marca, dois links, copyright. Nada além disso. */
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-12 sm:flex-row">
        <p className="text-sm font-semibold tracking-[0.22em] text-ink">{site.wordmark}</p>
        <nav aria-label="Redes sociais" className="flex items-center gap-8">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-mist transition-colors duration-300 hover:text-ink"
          >
            Instagram
          </a>
          <a
            href={`mailto:${site.email}`}
            className="text-sm text-mist transition-colors duration-300 hover:text-ink"
          >
            E-mail
          </a>
        </nav>
        <p className="text-xs text-faint">
          © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
