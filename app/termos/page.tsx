import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal-page-shell'

export const metadata: Metadata = { title: 'Termos de Uso | SD Tráfego & Dados' }

export default function TermosSitePage() {
  return (
    <LegalPageShell title="Termos de Uso" badge="Condições Gerais">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">1. Objeto e Uso da Plataforma</h2>
        <p>Este site institucional (<strong className="text-foreground">www.sdtrafego.com.br</strong>) apresenta os serviços de gestão de tráfego pago, rastreamento de conversões e soluções digitais da <strong className="text-foreground">SD Tráfego &amp; Dados</strong> (CNAE 7319-0/02, Cascavel – PR), em conjunto com a <Link href="/privacidade" className="text-primary underline">Política de Privacidade</Link>.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">2. Campanhas, Contratos e Conformidade</h2>
        <p>A gestão, pausa ou encerramento de <strong className="text-foreground">campanhas, criativos, pixels e configurações</strong> segue os contratos e acordos comerciais vigentes, sem se confundir com a exclusão de dados pessoais regida pela LGPD. É vedado o uso para spam ou práticas contrárias à LGPD e às diretrizes da Meta e do Google.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">3. Contato e Foro</h2>
        <p>Dúvidas ou solicitações: <strong className="text-foreground">contato@sdtrafego.com.br</strong>. Fica eleito o foro da Comarca de Cascavel – PR para dirimir eventuais controvérsias.</p>
      </section>
    </LegalPageShell>
  )
}
