import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal-page-shell'

export const metadata: Metadata = { title: 'Exclusão de Dados do Usuário | SD Tráfego & Dados' }

export default function ExclusaoSitePage() {
  return (
    <LegalPageShell title="Exclusão de Dados do Usuário" badge="LGPD & Meta Data Deletion">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">1. Como Solicitar a Exclusão</h2>
        <p>Envie e-mail para <strong className="text-foreground">contato@sdtrafego.com.br</strong> com o assunto <strong className="text-foreground">“Solicitação de Exclusão de Dados – LGPD”</strong>, informando nome completo e o identificador utilizado (telefone com DDD, @ do Instagram, perfil do Facebook/Messenger ou e-mail). A exclusão ou anonimização ocorre em até <strong className="text-foreground">5 (cinco) dias úteis</strong> após confirmação.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">2. Campanhas, Retenção Legal e Revogação na Meta</h2>
        <p>A exclusão de dados pessoais não encerra automaticamente <strong className="text-foreground">campanhas ou contratos comerciais</strong> ativos (veja os <Link href="/termos" className="text-primary underline">Termos de Uso</Link>), nem apaga registros exigidos por obrigação legal/fiscal. Você também pode revogar permissões diretamente na sua conta Meta em <strong className="text-foreground">Configurações e Privacidade &gt; Aplicativos e Sites</strong>.</p>
      </section>
    </LegalPageShell>
  )
}
