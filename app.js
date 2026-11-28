document.addEventListener('click', event => {
 const showButton = event.target.closest('[data-show]');
 if (showButton) { show(showButton.dataset.show); return; }
 const pageButton = event.target.closest('[data-page]');
 if (pageButton) { page(pageButton.dataset.page, pageButton); }
});
document.querySelector('[data-show="preview"]').addEventListener('click',()=>show('preview'));
document.querySelector('[data-show="access"]').addEventListener('click',()=>show('access'));

function show(id){document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));document.getElementById(id).classList.add('active');window.scrollTo(0,0)}
const pages={
overview:['Visão geral','<b>Bem-vindo à prévia do AdEarn</b>O painel real será carregado somente depois do login seguro. Nenhum saldo, anúncio ou usuário fictício está sendo contado como dado real.'],
ads:['Campanhas','<b>Campanhas ainda não disponíveis</b>Esta área receberá campanhas de provedores autorizados. Não há vídeos publicitários reais nem recompensas ativas.'],
wallet:['Carteira','<b>Carteira desativada</b>Não existe saldo financeiro real nesta versão. Chaves Pix e dados bancários não devem ser enviados.'],
history:['Histórico','<b>Nenhuma movimentação real</b>O histórico será preenchido apenas por eventos confirmados pelo servidor.'],
settings:['Configurações','<b>Configurações da conta</b>As opções de perfil e segurança serão liberadas após a implementação do login online.']
};
function page(key,button){document.querySelectorAll('.navbtn').forEach(b=>b.classList.remove('active'));button.classList.add('active');document.getElementById('pageTitle').textContent=pages[key][0];document.getElementById('pageBody').innerHTML=pages[key][1]}
