(() => {
  const root=document.documentElement;
  const nav=document.querySelector('#primary-nav');
  const menu=document.querySelector('[data-nav-toggle]');
  const theme=document.querySelector('[data-theme-toggle]');
  const colorScheme=window.matchMedia('(prefers-color-scheme: dark)');
  const themeKey='ztl-theme-preference';

  function setTheme(mode) {
    const dark=mode==='dark';
    root.dataset.theme=mode;
    document.body.classList.toggle('theme-dark',dark);
    document.body.classList.toggle('theme-light',!dark);
    theme.setAttribute('aria-pressed',String(dark));
    theme.title=dark?'Switch to light mode':'Switch to dark mode';
    const meta=document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content=dark?'#0b1019':'#f7f9fd';
  }

  let preference;
  try { preference=localStorage.getItem(themeKey); } catch { /* Private browsing */ }
  const systemMode=()=>colorScheme.matches?'dark':'light';
  const manual=['dark','light'].includes(preference);
  setTheme(manual?preference:root.dataset.theme||systemMode());
  theme.hidden=false;
  theme.addEventListener('click',()=>{
    preference=root.dataset.theme==='dark'?'light':'dark';
    setTheme(preference);
    try {localStorage.setItem(themeKey,preference);} catch { /* Page-local choice */ }
  });
  theme.addEventListener('contextmenu',event=>{
    event.preventDefault();
    preference=null;
    setTheme(systemMode());
    try {localStorage.removeItem(themeKey);} catch { /* Page-local choice */ }
  });
  colorScheme.addEventListener('change',()=>{if(!preference)setTheme(systemMode())});

  function setMenu(open) {
    nav.classList.toggle('is-open',open);
    menu.classList.toggle('is-active',open);
    menu.setAttribute('aria-expanded',String(open));
    document.body.classList.toggle('nav-open',open);
  }
  menu.hidden=false;
  menu.addEventListener('click',()=>setMenu(!nav.classList.contains('is-open')));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&nav.classList.contains('is-open')){
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click',event=>{if(!menu.contains(event.target))setMenu(false)});
  function dismissOutside(event) {
    if(nav.classList.contains('is-open')&&!nav.contains(event.target)&&!menu.contains(event.target))setMenu(false);
  }
  // Touches on the background may end without a click in WebKit.
  document.addEventListener('pointerdown',dismissOutside);
  document.addEventListener('focusin',dismissOutside);
  window.addEventListener('resize',()=>{if(window.innerWidth>=960)setMenu(false)});
  document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=new Date().getFullYear()});

  const controls=document.querySelector('.layers');
  if (controls) {
    const choices=controls.querySelectorAll('[data-layer]');
    const stations=document.querySelectorAll('[data-node]');
    function select(button) {
      for (const item of choices) item.setAttribute('aria-pressed',String(item===button));
      for (const station of stations) {
        station.classList.toggle('selected',station.dataset.node===button.dataset.layer);
      }
      controls.querySelector('p').textContent=button.dataset.caption;
    }
    for(const item of choices)item.addEventListener('click',()=>select(item));
    select(choices[0]);
    controls.hidden=false;
  }

  if('serviceWorker' in navigator&&location.protocol!=='file:'){
    window.addEventListener('load',()=>{
      navigator.serviceWorker.register('/service-worker.js').catch(()=>{});
    });
  }
})();
