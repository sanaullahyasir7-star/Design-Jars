/* Design Jars: glass lens over the home headline.
   Moves with transforms only; eases toward the cursor; drifts on its own on touch screens. */
(()=>{
  const wrap=document.querySelector('.hero .headline');
  if(!wrap)return;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(reduce.matches||window.matchMedia('(max-width: 600px)').matches)return;
  const h1=wrap.querySelector('h1'),lens=wrap.querySelector('.lens'),inner=lens&&lens.querySelector('.lens-inner');
  if(!h1||!inner)return;
  const clone=document.createElement('div');
  clone.className='lens-h1';
  clone.innerHTML=h1.innerHTML;
  inner.appendChild(clone);
  const S=1.45;
  let W=0,H=0,D=0,x=0,y=0,tx=0,ty=0,pointer=false,visible=true,t0=performance.now();
  const measure=()=>{W=h1.offsetWidth;H=h1.offsetHeight;D=lens.offsetWidth;clone.style.width=W+'px'};
  measure();
  new ResizeObserver(measure).observe(h1);
  const auto=t=>{const s=(t-t0)/1000;return[(W-D)*(.5+.45*Math.sin(s*.42)),(H-D)*(.5+.5*Math.sin(s*.31+1.2))]};
  [x,y]=auto(t0);
  const hero=document.querySelector('.hero');
  const fine=window.matchMedia('(pointer: fine)').matches;
  if(fine){
    hero.addEventListener('pointermove',e=>{const r=h1.getBoundingClientRect();pointer=true;tx=e.clientX-r.left-D/2;ty=e.clientY-r.top-D/2},{passive:true});
    hero.addEventListener('pointerleave',()=>{pointer=false},{passive:true});
  }
  let running=true;
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!running){running=true;requestAnimationFrame(frame)}}).observe(hero);
  const frame=t=>{
    if(!visible){running=false;return}
    {
      if(!pointer){[tx,ty]=auto(t)}
      const k=pointer?.14:.05;
      x+=(tx-x)*k;y+=(ty-y)*k;
      const r=D/2;
      lens.style.transform=`translate3d(${x}px,${y}px,0)`;
      inner.style.transform=`translate3d(${r-S*(x+r)}px,${r-S*(y+r)}px,0) scale(${S})`;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  setTimeout(()=>lens.classList.add('on'),1500);
})();
