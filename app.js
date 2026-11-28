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
  settings: ['Configurações', 'Configurações da conta', 'As opções de perfil, senha e segurança serão liberadas após a implementação do sistema de contas.', 'A conta ainda não está conectada.'],
  referrals: ['Indicações', 'Indicações ainda não disponíveis', 'O programa de convites não está ativo. Não existem links de indicação nem comissões nesta versão.', 'O recurso só será anunciado após regras claras e validação.'],
  notifications: ['Notificações', 'Nenhum aviso novo', 'As notificações da conta serão exibidas aqui quando o sistema estiver conectado.', 'Você está vendo uma prévia sem notificações reais.'],
  support: ['Ajuda e suporte', 'Central de ajuda', 'O canal de suporte oficial será divulgado nesta página quando estiver pronto. Não envie senhas ou dados financeiros por mensagens.', 'Estamos preparando a central de atendimento.']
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


// Account screens — front-end prototype only; no credentials are transmitted or stored.
const authForms = {
  login: document.getElementById('login-form'),
  register: document.getElementById('register-form'),
  reset: document.getElementById('reset-form')
};
function setAuthTab(tab) {
  if (!authForms[tab]) return;
  Object.entries(authForms).forEach(([name, form]) => {
    form.hidden = name !== tab;
    form.classList.toggle('auth-form-active', name === tab);
  });
  document.querySelectorAll('[data-auth-tab]').forEach(button => {
    const active = button.dataset.authTab === tab;
    if (button.classList.contains('auth-tab')) {
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    }
  });
  const feedback = document.getElementById('auth-feedback');
  feedback.textContent = 'Prévia visual: o cadastro e o login online ainda não estão conectados ao servidor. Não envie dados reais.';
  feedback.classList.remove('success');
}
document.addEventListener('click', event => {
  const tabButton = event.target.closest('[data-auth-tab]');
  if (tabButton) setAuthTab(tabButton.dataset.authTab);
  const toggle = event.target.closest('[data-toggle-password]');
  if (toggle) {
    const input = document.getElementById(toggle.dataset.togglePassword);
    const reveal = input.type === 'password';
    input.type = reveal ? 'text' : 'password';
    toggle.textContent = reveal ? 'Ocultar' : 'Mostrar';
    toggle.setAttribute('aria-label', reveal ? 'Ocultar senha' : 'Mostrar senha');
  }
});
Object.entries(authForms).forEach(([kind, form]) => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const feedback = document.getElementById('auth-feedback');
    if (!form.reportValidity()) return;
    if (kind === 'register' && document.getElementById('register-password').value !== document.getElementById('register-confirm').value) {
      feedback.textContent = 'As senhas não coincidem. Confira os campos e tente novamente.';
      feedback.classList.remove('success');
      return;
    }
    feedback.textContent = kind === 'login'
      ? 'O visual de login está pronto, mas a autenticação ainda não foi conectada. Nenhum dado foi enviado ou salvo.'
      : kind === 'register'
      ? 'A tela de cadastro está pronta. A criação de contas só será ativada depois da implementação e dos testes do servidor seguro. Nenhum dado foi enviado ou salvo.'
      : 'A recuperação de senha será ativada junto com o sistema de contas. Nenhum e-mail foi enviado.';
    feedback.classList.remove('success');
  });
});
setAuthTab('login');
