import React from 'react';
import { SiteFooter } from '../components/Footer';

export function PrivacyPage({ setRoute }) {
  return (
    <div className="privacidade-page" data-screen-label="Privacidade">
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#/" onClick={(e) => { e.preventDefault(); setRoute('hub'); }}>Início</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Privacidade</span>
          </nav>
          <p className="eyebrow">Políticas · v1.1</p>
          <h1 className="page-title">Política de Privacidade</h1>
          <p className="lede">
            Este documento descreve como coletamos, usamos, armazenamos e protegemos as informações geradas por seu acesso e uso de nosso site. Navegar pelo site não significa aceitar a coleta de dados analíticos: ela só acontece se você permitir no aviso de cookies.
          </p>
        </div>
      </section>

      <section className="privacidade-body">
        <div className="container privacidade-container">
          <div className="privacidade-content">

            <section className="privacidade-section">
              <h2>1. Introdução</h2>
              <p>
                Bem-vindo ao Acessibilidade Online ("nós", "nosso" ou "site"). Esta política detalha o tratamento de dados no nosso ecossistema de ferramentas de acessibilidade.
              </p>
            </section>

            <section className="privacidade-section">
              <h2>2. Informações Coletadas</h2>
              <h3>2.1. Dados de Navegação (não identificáveis)</h3>
              <p>
                Se você aceitar os cookies analíticos, utilizamos ferramentas para entender o comportamento geral no site e melhorar a usabilidade para toda a comunidade desenvolvedora:
              </p>
              <ul>
                <li>
                  <strong>Google Analytics:</strong> Coletamos dados agregados sobre visitas, páginas acessadas, tempo de permanência, eventos (cliques, rolagens, etc.) e informações de dispositivo (navegador, sistema operacional, resolução). Essas informações são armazenadas de forma estatística e não identificável.
                </li>
                <li>
                  <strong>Microsoft Clarity:</strong> Coletamos gravações de sessões (heatmaps, cliques, comportamento de rolagem e navegação) de forma anônima, sem associar os dados a pessoas específicas, com a finalidade exclusiva de otimização de interface.
                </li>
              </ul>
            </section>

            <section className="privacidade-section">
              <h2>3. Cookies</h2>
              <h3>3.1. O que são Cookies?</h3>
              <p>
                Cookies são pequenos arquivos de texto salvos no seu dispositivo quando você visita um site. Eles facilitam o funcionamento da plataforma e nos ajudam a entender como o site é utilizado.
              </p>

              <h3>3.2. Tipos de Cookies Utilizados</h3>
              <ul>
                <li>
                  <strong>Essenciais e Preferências:</strong> Guardam o tema, os ajustes de acessibilidade, o progresso do checklist e a sua escolha sobre cookies. Não são cookies: ficam no armazenamento local do seu navegador (<span lang="en">localStorage</span>), não são enviados para nós e permanecem até você limpar os dados do site.
                </li>
                <li>
                  <strong>Analíticos e Desempenho (Google Analytics e Microsoft Clarity):</strong> Só são usados se você aceitar. Coletam dados sobre como as pessoas usam as páginas, permitindo encontrar erros de código ou de layout.
                </li>
                <li>
                  <strong>Personalização e Marketing:</strong> Categoria opcional do aviso de cookies, reservada para recursos futuros. Hoje não usamos nenhuma ferramenta de marketing. Se isso mudar, esta política será atualizada.
                </li>
              </ul>

              <h3>3.3. Como Gerenciar e Desativar Cookies</h3>
              <p>
                Enquanto você não aceitar os cookies analíticos, ou se recusar, o Google Analytics e o Microsoft Clarity ficam em modo de consentimento negado e não gravam cookies no seu navegador. Recusar não muda nada no uso do site.
              </p>
              <p>
                O site usa o Google Tag Manager para gerenciar essas ferramentas. Ele é carregado em todas as visitas e recebe a sua escolha pelo modo de consentimento do Google (Consent Mode v2).
              </p>
              <p>
                Você pode mudar de ideia quando quiser no botão "Cookies", no rodapé do site. Ao retirar o aceite, a página é recarregada e a coleta para. Também é possível excluir os cookies nas configurações de privacidade do seu navegador (como Chrome, Firefox, Safari ou Edge).
              </p>
            </section>

            <section className="privacidade-section">
              <h2>4. Finalidade do Tratamento</h2>
              <p>
                Os dados estatísticos coletados servem unicamente para a análise de tráfego, medição de performance de novas ferramentas de acessibilidade e para garantir o desenvolvimento contínuo da plataforma.
              </p>
            </section>

            <section className="privacidade-section">
              <h2>5. Compartilhamento de Dados</h2>
              <p>
                Não vendemos ou alugamos dados coletados. As informações agregadas de tráfego são processadas pelo Google (Analytics) e pela Microsoft (Clarity) sob suas respectivas políticas de conformidade com a LGPD e GDPR.
              </p>
              <p>
                As fontes do site (Google Fonts) e o Google Tag Manager são carregados em todas as visitas, antes de qualquer escolha sobre cookies. Para entregá-los, o Google recebe dados técnicos da conexão, como o endereço IP e o navegador.
              </p>
              <p>
                O tradutor de Libras só é carregado quando você o ativa no painel de acessibilidade. Nesse caso, o VLibras, serviço do governo federal, recebe o texto que você escolher traduzir.
              </p>
            </section>

            <section className="privacidade-section">
              <h2>6. Armazenamento e Segurança</h2>
              <p>
                Toda a comunicação do nosso site é criptografada via protocolo TLS/SSL (HTTPS). No Google Analytics, os dados de usuários e eventos são retidos por até 14 meses, e os relatórios agregados podem ser mantidos por mais tempo. No Microsoft Clarity, as gravações de sessões são mantidas por 30 dias, ou por até 9 meses quando marcadas como favoritas ou etiquetadas, e os mapas de calor, por até 9 meses.
              </p>
            </section>

            <section className="privacidade-section">
              <h2>7. Direitos dos Usuários</h2>
              <p>
                Como coletamos dados anonimizados, não é viável associar estatísticas a identidades reais. Contudo, você tem total direito de desabilitar cookies analíticos ou solicitar informações de privacidade através do e-mail oficial: <a href="mailto:privacidade@acessibilidade.online">privacidade@acessibilidade.online</a>.
              </p>
            </section>

            <section className="privacidade-section">
              <h2>8. Alterações nesta Política</h2>
              <p>
                Podemos atualizar esta Política de Privacidade conforme novas ferramentas forem lançadas ou para adequação a diretrizes de segurança. Notificaremos as principais atualizações em destaque na interface.
              </p>
            </section>

            <footer className="privacidade-doc-footer">
              <p className="mono">Última atualização em 1º de janeiro de 2027.</p>
            </footer>

          </div>
        </div>
      </section>

      <SiteFooter setRoute={setRoute} />
    </div>
  );
}
