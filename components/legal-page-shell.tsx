import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteFooter } from '@/components/site-footer'

interface Props { title: string; badge: string; children: React.ReactNode }

export function LegalPageShell({ title, badge, children }: Props) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="size-4" /> Voltar ao site
          </Link>
          <span className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground">{badge}</span>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-12">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-2 text-xs text-muted-foreground">SD Tráfego &amp; Dados • Última atualização: 01 de dezembro de 2026 • CNAE 7319-0/02 • Cascavel – PR</p>
        <div className="mt-8 space-y-6 rounded-xl border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground sm:p-8">{children}</div>
      </main>
      <SiteFooter />
    </div>
  )
}
