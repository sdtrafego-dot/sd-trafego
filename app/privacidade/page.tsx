import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPageShell } from '@/components/legal-page-shell'

export const metadata: Metadata = { title: 'Política de Privacidade | SD Tráfego & Dados' }

export default function Page() {
  return (
    <LegalPageShell title="Política de Privacidade" badge="LGPD & Meta Platform">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">1. Identificação do Responsável e Escopo</h2>
        <p>Esta Política de Privacidade descreve como a <strong className="text-foreground">SD Tráfego &amp; Dados</strong> (CNAE 7319-0/02, Cascavel – PR) trata dados pessoais no âmbito institucional em <strong className="text-foreground">www.sdtrafego.com.br</strong> e operacional em <strong className="text-foreground">crm.sdtrafego.com.br</strong>, em observância à <strong className="text-foreground">Lei nº 13.709/2018 (LGPD)</strong>, à <strong className="text-foreground">Lei nº 12.965/2014 (Marco Civil da Internet)</strong> e às <strong className="text-foreground">Políticas da Plataforma Meta</strong>.</p>
        <p>Conforme o papel exercido em cada operação — seja como controladora de dados próprios/operacionais ou como operadora atuando sob instruções de empresas clientes — o tratamento observa os limites legais e contratuais aplicáveis.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">2. Categorias de Dados Tratados</h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong className="text-foreground">Identificação e contato:</strong> nome, nome de usuário (@), foto de perfil pública, número de telefone, endereço de e-mail e identificadores de plataforma (como PSID e IGSID).</li>
          <li><strong className="text-foreground">Atendimento e mensagens:</strong> conteúdos de texto, anexos, mídias, áudios e registros de interação recebidos ou enviados por canais integrados (como WhatsApp Business, Facebook Messenger e Instagram Direct) e CRM.</li>
          <li><strong className="text-foreground">Atribuição de tráfego e conversão:</strong> parâmetros UTM, identificadores de campanhas/anúncios e sinais de conversão utilizados para mensuração e rotina comercial.</li>
          <li><strong className="text-foreground">Dados técnicos e de segurança:</strong> endereço IP, tipo de navegador, registros de acesso/auditoria, tokens de integração e cookies estritamente necessários para autenticação e segurança.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">3. Finalidades e Bases Legais (Art. 7º e Art. 11 da LGPD)</h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong className="text-foreground">Execução de contrato ou diligências preliminares (Art. 7º, V):</strong> prestação de atendimento, gestão de relacionamento, suporte e execução de serviços contratados.</li>
          <li><strong className="text-foreground">Legítimo interesse (Art. 7º, IX):</strong> organização do fluxo comercial, melhoria operacional, prevenção a fraudes/abusos e mensuração de desempenho de campanhas, respeitados os direitos e expectativas do titular.</li>
          <li><strong className="text-foreground">Consentimento (Art. 7º, I):</strong> quando exigido por lei ou política específica para comunicações ou recursos opcionais, podendo ser revogado a qualquer tempo.</li>
          <li><strong className="text-foreground">Obrigação legal ou regulatória e exercício regular de direitos (Art. 7º, II e VI):</strong> cumprimento de exigências fiscais, contábeis, regulatórias e resguardo de direitos em processos administrativos ou judiciais.</li>
        </ul>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">4. Conformidade com as APIs da Meta e Vedação a Data Brokers</h2>
        <p>Dados obtidos por meio de APIs e integrações da Meta Platforms são utilizados exclusivamente para viabilizar as funcionalidades de atendimento, comunicação e gestão autorizadas no ambiente da empresa.</p>
        <p>A SD Tráfego &amp; Dados não vende, não aluga, não licencia e não compartilha dados pessoais ou dados obtidos via APIs da Meta com data brokers, corretores de dados ou terceiros não autorizados. O compartilhamento restringe-se a provedores de infraestrutura essenciais sob dever de confidencialidade e segurança, ou a autoridades competentes quando imposto por lei.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-lg font-semibold text-foreground">5. Segurança, Retenção, Eliminação Voluntária e Direitos (Art. 18)</h2>
        <p>Empregamos medidas técnicas e administrativas compatíveis com a operação, como transmissão criptografada (HTTPS/TLS), segregação de acessos e controle de credenciais. Os dados são mantidos apenas pelo tempo necessário às finalidades informadas, podendo ser eliminados ou anonimizados de forma voluntária pela agência quando encerrada a finalidade ou a relação de uso, ressalvadas as hipóteses de guarda legal (Art. 16 da LGPD).</p>
        <p>Nos termos do Art. 18 da LGPD, o titular pode solicitar confirmação da existência de tratamento, acesso, correção, anonimização, portabilidade, informação sobre compartilhamento, revogação de consentimento e eliminação de dados pelo e-mail <strong className="text-foreground">contato@sdtrafego.com.br</strong> ou pela página <Link href="/exclusao-de-dados" className="text-primary underline">Exclusão de Dados</Link>. Veja também os <Link href="/termos" className="text-primary underline">Termos de Uso</Link>.</p>
      </section>
    </LegalPageShell>
  )
}
