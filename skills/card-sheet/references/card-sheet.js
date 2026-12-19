{
const d=document,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCard=a=>a&&a.matches('.card')&&a.querySelector(':scope>details');
d.documentElement.classList.add('card-sheet-js');
d.querySelectorAll('.card').forEach(a=>{if(isCard(a))a.tabIndex=0});
let sheet=null,from=null;
const frameOf=a=>a.closest('[data-sheet-frame]')||a.closest('main')||d.body;
const box=f=>{const R=f.getBoundingClientRect();return{top:Math.max(0,R.top),left:Math.max(0,R.left),right:Math.min(innerWidth,R.right),bottom:Math.min(innerHeight,R.bottom)}};
const clip=(a,R)=>{const c=a.getBoundingClientRect(),r=parseFloat(getComputedStyle(a).borderTopLeftRadius)||0;return`inset(${Math.max(0,c.top-R.top)}px ${Math.max(0,R.right-c.right)}px ${Math.max(0,R.bottom-c.bottom)}px ${Math.max(0,c.left-R.left)}px round ${r}px)`};
const fit=()=>{if(!sheet)return;const R=box(frameOf(from));Object.assign(sheet.style,{top:R.top+'px',left:R.left+'px',width:(R.right-R.left)+'px',height:(R.bottom-R.top)+'px'})};
const close=()=>{
  if(!sheet)return;const s=sheet,a=from;sheet=null;
  const done=()=>{s.remove();a.style.visibility='';a.focus({preventScroll:true})};
  if(still){done();return}
  s.querySelector('.sheet-body').animate([{opacity:1},{opacity:0}],{duration:140,fill:'forwards'});
  s.animate([{clipPath:'inset(0px 0px 0px 0px round 0px)'},{clipPath:clip(a,box(frameOf(a)))}],{duration:300,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).onfinish=done;
};
const open=a=>{
  if(sheet||!isCard(a))return;
  const s=d.createElement('div');s.className='sheet';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');
  const lab=a.querySelector('h1,h2,h3,h4');if(lab)s.setAttribute('aria-label',lab.textContent.trim());
  for(const v of['--accent','--a']){const x=getComputedStyle(a).getPropertyValue(v);if(x)s.style.setProperty(v,x)}
  s.innerHTML='<button class="sheet-close" type="button"></button><div class="sheet-body"></div>';
  s.querySelector('.sheet-close').textContent=d.documentElement.dataset.close||'Close';
  const bd=s.querySelector('.sheet-body');bd.innerHTML=a.innerHTML;
  bd.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));
  bd.querySelectorAll('details').forEach(x=>{x.querySelector(':scope>summary')?.remove();x.replaceWith(...x.childNodes)});
  let y0=null,t0=0,p0=null;
  s.addEventListener('click',e=>{if(e.target.closest('a,button'))return;const n=performance.now();if(p0&&n-t0<350&&Math.hypot(e.clientX-p0[0],e.clientY-p0[1])<40){p0=null;close()}else{t0=n;p0=[e.clientX,e.clientY]}});
  s.addEventListener('touchstart',e=>{y0=s.scrollTop<=0?e.touches[0].clientY:null},{passive:true});
  s.addEventListener('touchmove',e=>{if(y0!==null&&e.touches[0].clientY-y0>90){y0=null;close()}},{passive:true});
  sheet=s;from=a;fit();d.body.append(s);a.style.visibility='hidden';
  s.querySelector('.sheet-close').addEventListener('click',close);
  s.querySelector('.sheet-close').focus({preventScroll:true});
  if(!still){
    s.animate([{clipPath:clip(a,box(frameOf(a)))},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:420,easing:'cubic-bezier(.25,.8,.25,1)'});
    bd.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:300,delay:150,easing:'ease-out',fill:'backwards'});
  }
};
d.addEventListener('click',e=>{
  if(sheet&&sheet.contains(e.target))return;
  const k=e.target.closest('a[href^="#"]');
  if(k){
    close();
    const el=d.getElementById(decodeURIComponent(k.getAttribute('href').slice(1)));
    if(isCard(el)&&!el.closest('.panels')){e.preventDefault();el.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});setTimeout(()=>open(el),still?0:500)}
    return;
  }
  const a=e.target.closest('.card');if(!a||e.target.closest('a,button,summary,input,select,textarea'))return;open(a);
});
d.addEventListener('keydown',e=>{
  if(e.key==='Escape'){close();return}
  const a=e.target;if(a&&a.matches&&isCard(a)&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(a)}
});
d.addEventListener('panels:reveal',e=>open(e.target));
d.addEventListener('panels:change',close);
addEventListener('resize',fit);
}
