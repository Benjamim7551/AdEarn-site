const API = '';
const desktopMode = new URLSearchParams(location.search).get('desktop') === '1';
if (desktopMode) { document.body.classList.add('desktop-mode'); document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id==='desktop-login')); }
const views = [...document.querySelectorAll('.view')];
const authForms = {login:document.getElementById('login-form'),register:document.getElementById('register-form'),reset:document.getElementById('reset-form')};
const feedback = document.getElementById('auth-feedback');
const getToken = () => sessionStorage.getItem('adearn_session');
function showView(id){views.forEach(v=>v.classList.toggle('active',v.id===id));window.scrollTo({top:0,behavior:'smooth'});if(id==='preview')setPage('overview')}
const content={
 overview:['Visão geral','Bem-vindo ao AdEarn','Sua conta está conectada. Esta plataforma ainda está em fase de construção e não possui campanhas remuneradas ou saldo.','Conta autenticada com segurança pelo servidor.'],
 campaigns:['Campanhas','Campanhas indisponíveis','Nenhuma campanha remunerada foi ativada. Não há anúncios, tarefas ou recompensas disponíveis neste momento.','A área será ativada após a aprovação dos parceiros.'],
 wallet:['Carteira','Carteira indisponível','Não existe saldo financeiro nesta versão. Não informe chave Pix, CPF ou dados bancários.','Nenhum valor foi creditado ou prometido.'],
 history:['Histórico','Sem movimentações','Ainda não existem movimentações financeiras ou recompensas na plataforma.','Nenhuma transação registrada.'],
 settings:['Configurações','Configurações da conta','Conta criada com e-mail e senha protegida por hash. Para alterar credenciais, aguarde os recursos oficiais.','Nunca compartilhe sua senha.'],
 referrals:['Indicações','Indicações ainda não disponíveis','O programa de convites não está ativo. Não existem links ou comissões nesta versão.','O recurso será anunciado se aprovado.'],
 notifications:['Notificações','Nenhum aviso novo','Avisos da plataforma serão exibidos aqui quando houver novidades.','Você está em dia.'],
 support:['Ajuda e suporte','Central de ajuda','Não envie senhas, CPF ou dados bancários por mensagens. O canal oficial será divulgado nesta página.','Central em preparação.']
};
function setPage(key){const item=content[key];if(!item)return;document.querySelectorAll('.nav-item').forEach(b=>{const active=b.dataset.page===key;b.classList.toggle('selected',active);b.setAttribute('aria-current',active?'page':'false')});document.getElementById('dash-title').textContent=item[0];document.getElementById('panel-title').textContent=item[1];document.getElementById('panel-text').textContent=item[2];document.getElementById('panel-foot').textContent=item[3]}
document.addEventListener('click',e=>{
 const v=e.target.closest('[data-view]');if(v){e.preventDefault();showView(v.dataset.view);return}
 const p=e.target.closest('[data-page]');if(p)setPage(p.dataset.page);
 const t=e.target.closest('[data-auth-tab]');if(t)setAuthTab(t.dataset.authTab);
 const toggle=e.target.closest('[data-toggle-password]');if(toggle){const input=document.getElementById(toggle.dataset.togglePassword),reveal=input.type==='password';input.type=reveal?'text':'password';toggle.textContent=reveal?'Ocultar':'Mostrar';toggle.setAttribute('aria-label',reveal?'Ocultar senha':'Mostrar senha')}
 if(e.target.closest('#logout-button'))logout();
});
function setAuthTab(tab){if(!authForms[tab])return;Object.entries(authForms).forEach(([name,form])=>form.hidden=name!==tab);document.querySelectorAll('.auth-tab').forEach(b=>{const active=b.dataset.authTab===tab;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active))});feedback.textContent=tab==='reset'?'Informe o e-mail da conta. O envio de recuperação será habilitado assim que o domínio remetente for verificado.':'Use sua conta AdEarn. Seus dados são enviados diretamente ao servidor protegido.';feedback.classList.remove('success','error')}
function message(text,type=''){feedback.textContent=text;feedback.classList.toggle('success',type==='success');feedback.classList.toggle('error',type==='error')}
async function api(path,body,method='POST'){const headers={'Content-Type':'application/json'};if(getToken())headers.Authorization='Bearer '+getToken();const response=await fetch(API+path,{method,headers,body:body?JSON.stringify(body):undefined,credentials:'omit',cache:'no-store'});let data={};try{data=await response.json()}catch{}if(!response.ok)throw new Error(data.error||'Não foi possível concluir. Tente novamente.');return data}
async function login(email,password){const data=await api('/api/login',{email,password});sessionStorage.setItem('adearn_session',data.token);enterDashboard(data.user)}
function enterDashboard(user){document.getElementById('dash-title').textContent='Olá, '+user.username;document.getElementById('panel-title').textContent='Bem-vindo à sua conta';document.getElementById('panel-text').textContent='Seu cadastro foi criado e sua sessão está ativa. O AdEarn ainda não oferece campanhas remuneradas, carteira ou saques.';document.getElementById('panel-foot').textContent='Conta conectada: '+user.email;const note=document.querySelector('.side-note');note.innerHTML='SESSÃO ATIVA<br><b>'+escapeText(user.username)+'</b>';showView('preview');setPage('overview');document.getElementById('dash-title').textContent='Olá, '+user.username;document.getElementById('panel-title').textContent='Bem-vindo à sua conta';document.getElementById('panel-text').textContent='Seu cadastro foi criado e sua sessão está ativa. O AdEarn ainda não oferece campanhas remuneradas, carteira ou saques.';document.getElementById('panel-foot').textContent='Conta conectada: '+user.email;const heading=document.querySelector('.dash-heading');let out=document.getElementById('logout-button');if(!out){out=document.createElement('button');out.id='logout-button';out.className='btn btn-outline';out.textContent='Sair';heading.append(out)}}
function escapeText(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function logout(){try{await api('/api/logout',null)}catch{}sessionStorage.removeItem('adearn_session');const note=document.querySelector('.side-note');note.innerHTML='MODO DE ACESSO<br><b>Conta desconectada</b>';document.getElementById('logout-button')?.remove();showView(desktopMode?'desktop-login':'access');setAuthTab('login');message('Você saiu da sua conta.','success')}
Object.entries(authForms).forEach(([kind,form])=>form.addEventListener('submit',async e=>{
 e.preventDefault();if(!form.reportValidity())return;const submit=form.querySelector('button[type="submit"]');submit.disabled=true;submit.textContent='Aguarde...';
 try{
  if(kind==='login'){await login(document.getElementById('login-email').value,document.getElementById('login-password').value);message('Login realizado.','success')}
  else if(kind==='register'){
   const username=document.getElementById('register-name').value.trim(),email=document.getElementById('register-email').value,password=document.getElementById('register-password').value,confirm=document.getElementById('register-confirm').value;
   if(password!==confirm)throw new Error('As senhas não coincidem.');
   await api('/api/register',{username,email,password});form.reset();setAuthTab('login');document.getElementById('login-email').value=email;message('Cadastro criado com sucesso! Agora entre com seu e-mail e senha.','success');
  }else{throw new Error('O envio ainda não foi ativado: falta configurar e verificar o domínio de e-mail do AdEarn.');}
 }catch(err){message(err.message,'error')}finally{submit.disabled=false;submit.innerHTML=kind==='login'?'Entrar <span>→</span>':kind==='register'?'Criar conta <span>→</span>':'Enviar instruções <span>→</span>'}
}));
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{const target=document.querySelector(link.getAttribute('href'));if(target&&document.getElementById('home').classList.contains('active')){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}}));
(async()=>{if(!getToken())return;try{const data=await api('/api/me',null,'GET');enterDashboard(data.user)}catch{sessionStorage.removeItem('adearn_session')}})();
setAuthTab('login');

if (desktopMode) { document.title='AdEarn — Entrar'; window.addEventListener('DOMContentLoaded',()=>{document.getElementById('login-email')?.focus()}); }
