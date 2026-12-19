{
const d=document,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mn=d.querySelector('.panels'),nav=d.querySelector('.panel-tabs'),bar=nav&&nav.querySelector('ul');
if(mn&&bar){
  d.documentElement.classList.add('panels-js');
  const tabs=[...bar.querySelectorAll('a[href^="#"]')],panels=[...mn.children];
  const tabOf=panels.map(p=>tabs.find(t=>t.getAttribute('href')==='#'+p.id)||null);
  const goo=nav.dataset.ink==='drop';
  if(goo&&!d.getElementById('panel-goo')){
    const s=d.createElementNS('http://www.w3.org/2000/svg','svg');
    s.setAttribute('aria-hidden','true');s.setAttribute('width','0');s.setAttribute('height','0');s.style.position='absolute';
    s.innerHTML='<filter id="panel-goo" x="-5%" y="-40%" width="110%" height="180%"><feGaussianBlur stdDeviation="6"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 18 -7"/></filter>';
    d.body.append(s);
  }
  const ink=d.createElement('li');ink.className='panel-ink';ink.setAttribute('aria-hidden','true');ink.innerHTML='<i></i><b></b>';bar.prepend(ink);
  const pill=ink.querySelector('i'),drop=ink.querySelector('b');
  const lr=t=>t?{l:t.offsetLeft,r:t.offsetLeft+t.offsetWidth}:null;
  let on=-1,raf=0;
  const draw=()=>{
    raf=0;ink.style.width=bar.scrollWidth+'px';
    const n=panels.length,w=mn.clientWidth||1,p=Math.max(0,Math.min(n-1,mn.scrollLeft/w));
    const i=Math.min(n-1,Math.floor(p)),f=p-i,a=lr(tabOf[i])||lr(tabOf[Math.round(p)]),b=lr(tabOf[Math.min(i+1,n-1)])||a;
    if(!a)return;
    const dir=b.l>=a.l?1:-1,eo=1-(1-f)**2,ei=f*f,L=(x,y,k)=>x+(y-x)*k;
    const left=goo?(dir>0?L(a.l,b.l,ei):L(a.l,b.l,eo)):L(a.l,b.l,f),right=goo?(dir>0?L(a.r,b.r,eo):L(a.r,b.r,ei)):L(a.r,b.r,f);
    const k=still||!goo?0:Math.sin(Math.PI*f);
    pill.style.width=(right-left)+'px';
    pill.style.transform=`translateX(${left}px) scaleY(${1-.26*k})`;
    drop.style.transform=`translateX(${(dir>0?left:right)-22-dir*14*k}px) scale(${.75*k})`;
    const c=Math.round(p);
    if(c!==on){
      on=c;
      tabs.forEach(t=>{const y=t===tabOf[c];t.classList.toggle('on',y);if(y)t.setAttribute('aria-current','true');else t.removeAttribute('aria-current')});
      const t=tabOf[c];if(t)bar.scrollTo({left:t.offsetLeft-(bar.clientWidth-t.offsetWidth)/2,behavior:still?'auto':'smooth'});
      mn.dispatchEvent(new CustomEvent('panels:change',{bubbles:true,detail:{index:c,panel:panels[c]}}));
    }
  };
  const ask=()=>{if(!raf)raf=requestAnimationFrame(draw)};
  const go=i=>mn.scrollTo({left:i*mn.clientWidth,behavior:still?'auto':'smooth'});
  mn.addEventListener('scroll',ask,{passive:true});
  tabs.forEach(t=>t.addEventListener('click',e=>{const i=panels.findIndex(p=>'#'+p.id===t.getAttribute('href'));if(i<0)return;e.preventDefault();go(i)}));
  d.addEventListener('click',e=>{
    const k=e.target.closest('a[href^="#"]');if(!k||bar.contains(k))return;
    const el=d.getElementById(decodeURIComponent(k.getAttribute('href').slice(1)));if(!el||!mn.contains(el))return;
    const i=panels.findIndex(p=>p.contains(el));if(i<0)return;
    e.preventDefault();go(i);
    if(el!==panels[i]){
      const P=panels[i];P.scrollTo({top:P.scrollTop+el.getBoundingClientRect().top-P.getBoundingClientRect().top-12,behavior:still?'auto':'smooth'});
      setTimeout(()=>el.dispatchEvent(new CustomEvent('panels:reveal',{bubbles:true})),still?0:600);
    }
  },true);
  const ro=new ResizeObserver(ask);ro.observe(mn);ro.observe(bar);
  draw();
}
}
