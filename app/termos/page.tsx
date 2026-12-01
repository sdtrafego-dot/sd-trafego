import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal-page-shell'

export const metadata: Metadata = { title: 'Termos de Uso | SD Tráfego & Dados' }

export default function Page() {
  return (
    <LegalPageShell title="Termos de Uso" badge="Condições Gerais e Operação">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">1. Aceitação e Objeto da Plataforma</h2>
        <p>Estes Termos de Uso regulam o acesso e a utilização de <strong className="text-foreground">www.sdtrafego.com.br</strong>, de <strong className="text-foreground">crm.sdtrafego.com.br</strong> e dos recursos vinculados operados pela <strong className="text-foreground">SD Tráfego &amp; Dados</strong> (CNAE 7319-0/02, Cascavel – PR). Ao acessar ou utilizar a plataforma, o usuário declara que leu e concorda com estes Termos e com a <Link href="/privacidade" className="text-primary underline">Política de Privacidade</Link>.</p>
        <p>A plataforma e os serviços reúnem gestão de aquisição, rastreamento de eventos/conversões, gestão de relacionamento (CRM), atendimento multicanal e apoio operacional a campanhas e automações.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">2. Responsabilidades do Usuário e Conformidade Legal</h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong className="text-foreground">Base lícita para contatos:</strong> o usuário e a empresa operadora são responsáveis por assegurar que o contato com leads e clientes observa a LGPD (Lei nº 13.709/2018) e as regras aplicáveis a cada canal de comunicação.</li>
          <li><strong className="text-foreground">Proibição de spam e abuso:</strong> são vedados envios não solicitados em massa, práticas enganosas, tentativas de burlar limites de plataformas ou uso ilícito de dados e credenciais.</li>
          <li><strong className="text-foreground">Segurança de acesso:</strong> cada usuário é responsável pela confidencialidade de suas credenciais e por notificar imediatamente a SD Tráfego &amp; Dados em caso de acesso indevido ou comprometimento de conta.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">3. Campanhas, Ativos Operacionais e Vínculo Contratual</h2>
        <p>A criação, ativação, pausa, edição ou exclusão de campanhas, criativos, fluxos, tags ou configurações operacionais rege-se pelos contratos comerciais, propostas ou instruções operacionais firmados entre a SD Tráfego &amp; Dados e a respectiva empresa contratante.</p>
        <p>O encerramento de um contrato comercial ou de uma etapa operacional não se confunde com a exclusão de dados pessoais regida pela LGPD: os efeitos sobre campanhas, acessos e arquivos seguem o instrumento contratual aplicável, enquanto dados pessoais seguem as regras de retenção, eliminação ou guarda legal previstas na Política de Privacidade e na lei.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">4. Integrações de Terceiros, Disponibilidade e Limitação de Responsabilidade</h2>
        <p>Parte das funcionalidades depende de serviços e APIs de terceiros (como plataformas Meta, provedores de nuvem, mensageria e infraestrutura de rede). Mudanças de políticas, limites técnicos, instabilidades ou interrupções originadas nesses serviços externos podem afetar temporariamente recursos específicos sem configurar culpa automática da plataforma.</p>
        <p>Na extensão permitida pela legislação aplicável, a SD Tráfego &amp; Dados não responde por danos indiretos, lucros cessantes decorrentes de decisões comerciais do usuário ou falhas imputáveis exclusivamente a terceiros ou a informações incorretas fornecidas pelo próprio usuário.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">5. Propriedade Intelectual, Suspensão e Foro</h2>
        <p>A marca SD Tráfego &amp; Dados, a identidade visual, a arquitetura, os códigos, fluxos e estruturas desenvolvidos pela plataforma pertencem à SD Tráfego &amp; Dados ou a seus respectivos licenciantes, sendo vedada a reprodução, engenharia reversa ou exploração não autorizada.</p>
        <p>O acesso poderá ser suspenso ou encerrado em caso de violação destes Termos, risco à segurança, determinação legal/de plataforma ou encerramento da relação comercial. Para questões de suporte ou conformidade, entre em contato pelo e-mail <strong className="text-foreground">contato@sdtrafego.com.br</strong>. Fica eleito o foro da comarca de Cascavel – PR, com exclusão de qualquer outro, por mais privilegiado que seja.</p>
      </section>
    </LegalPageShell>
  )
}
