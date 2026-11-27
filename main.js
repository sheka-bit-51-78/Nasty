/* Общая навигация, летающие сердечки и лепестки, плавные переходы */
(function(){
  const pages=[['index','Начало'],['letter','Письмо'],['cards','Ты особенная'],['surprises','Сюрпризы'],['finale','Финал']];
  const cur=document.body.dataset.page;
  const nav=document.createElement('nav');nav.className='nav';
  nav.innerHTML=pages.map(([p,t])=>`<a href="${p}.html"${p===cur?' class="on"':''}>${t}</a>`).join('');
  const fx=document.createElement('div');fx.className='fx';
  document.body.prepend(nav);document.body.prepend(fx);
  const n=+(document.body.dataset.fx||16),rnd=(a,b)=>a+Math.random()*(b-a);
  for(let i=0;i<n;i++){
    const h=i%2===0,e=document.createElement('i');e.className='p '+(h?'h':'r');if(h)e.textContent='♥';
    e.style.cssText=`left:${rnd(0,100)}%;--s:${h?rnd(10,30):rnd(9,20)}px;--d:${rnd(9,20)}s;--w:-${rnd(0,20)}s;--x:${rnd(-70,70)}px`;
    fx.appendChild(e);
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href$=".html"]');
    if(!a||e.metaKey||e.ctrlKey)return;
    e.preventDefault();document.body.classList.add('out');
    setTimeout(()=>location.href=a.href,480);
  });
  window.burst=(x,y,k=10)=>{
    for(let i=0;i<k;i++){
      const s=document.createElement('span'),a=rnd(0,6.28),d=rnd(50,140);
      s.className='bu';s.textContent=Math.random()<.5?'♥':'❀';
      s.style.cssText=`left:${x}px;top:${y}px;font-size:${rnd(14,28)}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-40}px;--r:${rnd(-90,90)}deg`;
      document.body.appendChild(s);setTimeout(()=>s.remove(),1400);
    }
  };
})();
