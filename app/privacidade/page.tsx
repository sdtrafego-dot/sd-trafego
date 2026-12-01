import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal-page-shell'

export const metadata: Metadata = { title: 'Política de Privacidade | SD Tráfego & Dados' }

export default function PrivacidadeSitePage() {
  return (
    <LegalPageShell title="Política de Privacidade" badge="LGPD • Meta Platform">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">1. Responsável e Escopo</h2>
        <p>A <strong className="text-foreground">SD Tráfego &amp; Dados</strong> (CNAE 7319-0/02, Cascavel – PR) trata dados pessoais em <strong className="text-foreground">www.sdtrafego.com.br</strong> e no ambiente operacional em <strong className="text-foreground">crm.sdtrafego.com.br</strong> conforme a <strong className="text-foreground">Lei nº 13.709/2018 (LGPD)</strong> e as <strong className="text-foreground">Políticas da Plataforma Meta</strong>.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">2. Dados, Finalidades e APIs da Meta</h2>
        <p>Coletamos informações de contato enviadas voluntariamente, parâmetros UTM/conversões e registros técnicos de acesso/atendimento. Dados obtidos via APIs da Meta são usados exclusivamente no atendimento e na operação autorizada, <strong className="text-foreground">sem venda ou compartilhamento com data brokers</strong>.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">3. Direitos do Titular e Exclusão</h2>
        <p>Você pode solicitar acesso, correção, revogação de consentimento ou eliminação de dados (Art. 18 da LGPD) pelo e-mail <strong className="text-foreground">contato@sdtrafego.com.br</strong> ou na página <Link href="/exclusao-de-dados" className="text-primary underline">Exclusão de Dados</Link>. Veja também os <Link href="/termos" className="text-primary underline">Termos de Uso</Link>.</p>
      </section>
    </LegalPageShell>
  )
}
