// Título de cada página (aba do navegador e HTML gerado no build).
// A NBR 17225 (5.13.1) e a WCAG 2.4.2 pedem um título que identifique cada página.
const SITE_NAME = 'Acessibilidade Online';

export const PAGE_TITLES = {
  '/': `${SITE_NAME} · Hub brasileiro de acessibilidade digital`,
  '/ferramentas': `Ferramentas · ${SITE_NAME}`,
  '/sobre': `Sobre · ${SITE_NAME}`,
  '/privacidade': `Política de privacidade · ${SITE_NAME}`,
  '/referencias': `Referências · ${SITE_NAME}`,
  '/ferramentas/checklist': `Checklist de acessibilidade · ${SITE_NAME}`,
  '/ferramentas/contraste': `Verificador de contraste · ${SITE_NAME}`,
  '/ferramentas/simulador': `Simulador de visão · ${SITE_NAME}`,
  '/ferramentas/avaliador': `Avaliador de acessibilidade · ${SITE_NAME}`,
};

export function getPageTitle(path) {
  return PAGE_TITLES[path] || PAGE_TITLES['/'];
}
