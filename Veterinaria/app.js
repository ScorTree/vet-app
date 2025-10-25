// Simple SPA navigation for mobile mockup
document.addEventListener('DOMContentLoaded', function(){
  const login = document.getElementById('login');
  const mainApp = document.getElementById('mainApp');
  const btnLogin = document.getElementById('btnLogin');
  const hambtn = document.getElementById('hambtn');
  const menu = document.getElementById('menu');
  const links = document.querySelectorAll('#menu nav a');
  const screens = document.querySelectorAll('.screen.mobile');
  const screenTitle = document.getElementById('screenTitle');
  const backBtn = document.getElementById('backBtn');

  function showScreen(id){
    screens.forEach(s=>s.classList.remove('active'));
    const target = document.getElementById(id);
    if(target) target.classList.add('active');
    screenTitle.textContent = id.charAt(0).toUpperCase() + id.slice(1).replace('_',' ');
    // close menu if open
    menu.classList.remove('open');
  }

  btnLogin.addEventListener('click', ()=>{
    // simple check
    const u = document.getElementById('inputUser').value;
    const p = document.getElementById('inputPass').value;
    // demo credentials
    if(u && p){
      login.classList.remove('active');
      login.classList.add('hidden');
      mainApp.classList.remove('hidden');
      showScreen('dashboard');
    } else {
      alert('Ingresa usuario y contraseña (cualquiera para demo).');
    }
  });

  hambtn.addEventListener('click', ()=>{ menu.classList.toggle('open'); });

  links.forEach(a=>{
    a.addEventListener('click', (e)=>{
      const target = e.target.getAttribute('data-target');
      showScreen(target);
    });
  });

  // in-screen buttons that navigate via data-target
  document.querySelectorAll('[data-target]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const t = e.currentTarget.getAttribute('data-target');
      if(t) showScreen(t);
    });
  });

  // close menu when tapping outside
  document.addEventListener('click', (e)=>{
    if(!menu.contains(e.target) && !hambtn.contains(e.target)){
      menu.classList.remove('open');
    }
  });
});
