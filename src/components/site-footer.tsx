import { getLegalInfo } from '@/lib/legal'
import { LegalLinks } from '@/components/legal-links'

export function SiteFooter() {
  const { supportEmail } = getLegalInfo()

  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 p-4 text-sm text-muted-foreground sm:px-8">
        <LegalLinks contactEmail={supportEmail} />
        <p>
          &copy; 2026 QR Code{' '}
          <a
            href="https://onetodone.com"
            target="_blank"
            rel="noopener"
            className="hover:text-foreground hover:underline underline-offset-4"
          >
            OneToDone
          </a>
        </p>
      </div>
    </footer>
  )
}
