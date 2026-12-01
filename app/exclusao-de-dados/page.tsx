import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal-page-shell'

export const metadata: Metadata = { title: 'Exclusão de Dados do Usuário | SD Tráfego & Dados' }

export default function Page() {
  return (
    <LegalPageShell title="Exclusão de Dados do Usuário" badge="LGPD & Meta Data Deletion">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">1. Solicitação de Exclusão pelo Titular (LGPD e Meta)</h2>
        <p>Titulares de dados pessoais (leads, contatos em atendimento ou usuários) podem solicitar a exclusão de seus dados pessoais tratados pela <strong className="text-foreground">SD Tráfego &amp; Dados</strong> (CNAE 7319-0/02, Cascavel – PR) seguindo o procedimento abaixo:</p>
        <ol className="list-decimal space-y-1.5 pl-5">
          <li>Envie mensagem para <strong className="text-foreground">contato@sdtrafego.com.br</strong> com o assunto <strong className="text-foreground">“Solicitação de Exclusão de Dados – LGPD”</strong>.</li>
          <li>Informe seu nome completo e os dados necessários para localizar o registro (como telefone com DDD, @ do Instagram, identificador/perfil no Facebook Messenger ou e-mail utilizado).</li>
          <li>A exclusão ou anonimização definitiva dos dados pessoais aplicáveis ocorre em até <strong className="text-foreground">5 (cinco) dias úteis</strong> após a confirmação dos dados, com retorno por e-mail.</li>
        </ol>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">2. Exclusão Voluntária e Ciclo de Vida pela Agência</h2>
        <p>A exclusão não ocorre apenas mediante pedido do titular. A SD Tráfego &amp; Dados pode excluir ou anonimizar dados de forma voluntária quando:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>A finalidade para a qual os dados foram coletados ou tratados no site ou no CRM for concluída ou deixar de ser necessária;</li>
          <li>Houver revogação de permissão, encerramento de integração ou inatividade prolongada sem base para retenção;</li>
          <li>Houver necessidade de prevenir abusos, proteger a segurança do ambiente ou cumprir diretrizes de conformidade e boas práticas da LGPD (Art. 15 e Art. 16).</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">3. Campanhas, Contratos e Retenções Obrigatórias por Lei</h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong className="text-foreground">Campanhas e encerramento de contrato:</strong> a gestão, pausa ou exclusão de campanhas, criativos e configurações segue os contratos e acordos comerciais firmados com cada empresa, conforme detalhado nos <Link href="/termos" className="text-primary underline">Termos de Uso</Link>. Dados métricos agregados que não identificam pessoas naturais não se confundem com dados pessoais de titulares.</li>
          <li><strong className="text-foreground">Obrigações legais e fiscais:</strong> registros exigidos por lei (como documentos fiscais, contábeis, comprovantes de operação ou logs obrigatórios) e informações necessárias ao exercício regular de direitos podem ser mantidos de forma segregada pelo prazo legal aplicável, mesmo após a exclusão de dados de contato ou atendimento.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">4. Revogação Direta de Acesso na Meta (Facebook / Instagram)</h2>
        <p>Caso tenha conectado sua conta ou concedido permissões pela Meta, você também pode revogar o acesso diretamente na sua conta em <strong className="text-foreground">Configurações e Privacidade &gt; Configurações &gt; Aplicativos e Sites</strong>, removendo o aplicativo SD Tráfego &amp; Dados. Para remoção de registros já gravados na base operacional, utilize o canal de e-mail indicado na seção 1.</p>
      </section>
    </LegalPageShell>
  )
}
