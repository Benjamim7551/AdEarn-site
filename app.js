const views = [...document.querySelectorAll('.view')];
function showView(id) {
  views.forEach(view => view.classList.toggle('active', view.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'preview') setPage('overview');
}
document.addEventListener('click', event => {
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) {
    event.preventDefault();
    showView(viewButton.dataset.view);
    return;
  }
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) setPage(pageButton.dataset.page);
});
const content = {
  overview: ['Visão geral', 'Bem-vindo ao AdEarn', 'Este painel mostra como a plataforma poderá ser organizada. O login e os dados da conta ainda não estão disponíveis.', 'Estamos preparando sua experiência.'],
  campaigns: ['Campanhas', 'Campanhas em preparação', 'Esta área será usada para apresentar campanhas de parceiros autorizados. Nenhum anúncio está ativo nesta versão.', 'As integrações serão anunciadas quando estiverem verificadas.'],
  wallet: ['Carteira', 'Carteira indisponível', 'Não existe saldo financeiro nesta demonstração. Não envie chave Pix, CPF ou dados bancários.', 'A carteira só será ativada com backend seguro e pagamentos verificados.'],
  history: ['Histórico', 'Sem movimentações', 'Não há transações reais nesta versão. O histórico futuro deverá mostrar apenas eventos confirmados pelo servidor.', 'Nenhuma movimentação foi registrada.'],
  settings: ['Configurações', 'Configurações da conta', 'As opções de perfil, senha e segurança serão liberadas após a implementação do sistema de contas.', 'A conta ainda não está conectada.']
};
function setPage(key) {
  const item = content[key];
  if (!item) return;
  document.querySelectorAll('.nav-item').forEach(button => {
    const active = button.dataset.page === key;
    button.classList.toggle('selected', active);
    button.setAttribute('aria-current', active ? 'page' : 'false');
  });
  document.getElementById('dash-title').textContent = item[0];
  document.getElementById('panel-title').textContent = item[1];
  document.getElementById('panel-text').textContent = item[2];
  document.getElementById('panel-foot').textContent = item[3];
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target && document.getElementById('home').classList.contains('active')) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
