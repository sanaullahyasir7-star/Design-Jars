(()=>{const menu=document.querySelector('.mobile-menu');const btns=[...document.querySelectorAll('.menu-toggle,.m-jar')];if(menu&&btns.length){const set=open=>{menu.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);btns.forEach(b=>{b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Close menu':'Open menu');const t=b.querySelector('.m-jar-t');if(t)t.textContent=open?'Close':'Menu'})};btns.forEach(b=>b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true')));menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));document.addEventListener('click',e=>{if(document.body.classList.contains('menu-open')&&!menu.contains(e.target)&&!e.target.closest('.menu-toggle,.m-jar'))set(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})}const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;const topButton=document.createElement('button');topButton.type='button';topButton.className='to-top';topButton.setAttribute('aria-label','Back to top');topButton.setAttribute('aria-hidden','true');topButton.tabIndex=-1;topButton.textContent='Top';document.body.appendChild(topButton);let topButtonVisible=false;let scrollPending=false;const syncTopButton=()=>{const show=window.scrollY>480;if(show!==topButtonVisible){topButtonVisible=show;topButton.classList.toggle('is-visible',show);topButton.tabIndex=show?0:-1;topButton.setAttribute('aria-hidden',String(!show))}scrollPending=false};window.addEventListener('scroll',()=>{if(!scrollPending){scrollPending=true;window.requestAnimationFrame(syncTopButton)}},{passive:true});syncTopButton();topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}));const crew=document.querySelector('.crew-num');if(crew&&'IntersectionObserver'in window&&!reduce){const end=parseInt(crew.textContent)||12;const suf=crew.textContent.replace(/[0-9]/g,'');const co=new IntersectionObserver(es=>{if(es[0].isIntersecting){co.disconnect();const t0=performance.now();const tick=t=>{const k=Math.min(1,(t-t0)/1100);crew.textContent=Math.round(end*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}},{threshold:.6});co.observe(crew)}if('IntersectionObserver'in window&&!reduce){const away=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-away',!e.isIntersecting)),{rootMargin:'120px'});document.querySelectorAll('.hero,.section').forEach(el=>away.observe(el))}const reveals=[...document.querySelectorAll('.reveal')];if('IntersectionObserver'in window&&!reduce){const io=new IntersectionObserver(entries=>entries.forEach((entry,i)=>{if(entry.isIntersecting){entry.target.style.transitionDelay=Math.min(i%4,3)*70+'ms';entry.target.classList.add('visible');io.unobserve(entry.target)}}),{threshold:.12});reveals.forEach(el=>io.observe(el))}else reveals.forEach(el=>el.classList.add('visible'));const labForm=document.querySelector('#jar-lab-form');if(labForm){const labOut=document.querySelector('#jar-lab-output');const clean=s=>String(s).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));const palettes={cafe:{bold:[['#102A22','Forest'],['#F1B55A','Honey'],['#F7E8CF','Oat'],['#C64D37','Chili']],calm:[['#314B42','Moss'],['#D9C6A2','Linen'],['#F5F0E6','Cream'],['#87958A','Sage']],warm:[['#663D32','Cocoa'],['#E2A06F','Apricot'],['#F6E5CC','Milk'],['#8C573E','Clay']],future:[['#132D35','Deep teal'],['#5BE0C1','Mint'],['#E8F5F1','Ice'],['#F29A62','Tangerine']]},fashion:{bold:[['#171717','Ink'],['#D7FF3F','Lime'],['#F4EFE6','Chalk'],['#FF573D','Pop']],calm:[['#35302C','Espresso'],['#B8A995','Stone'],['#F1EEE8','Ivory'],['#8C877E','Smoke']],warm:[['#633E39','Rosewood'],['#D7A193','Dusty rose'],['#F4EAE3','Silk'],['#A47756','Camel']],future:[['#171D39','Midnight'],['#91A9FF','Electric blue'],['#F0F1FF','Cloud'],['#E99EEA','Lilac']]},wellness:{bold:[['#343B2D','Olive'],['#F1A2A0','Petal'],['#F7F0E7','Cream'],['#C55E48','Coral']],calm:[['#6E8473','Eucalyptus'],['#D5DCCF','Mist'],['#F4F2E9','Chalk'],['#C7A88A','Sand']],warm:[['#80574B','Rosewood'],['#E6B8A0','Peach'],['#FAEEE5','Blush'],['#B28468','Clay']],future:[['#193C3E','Lagoon'],['#7CE0C4','Sea glass'],['#E9F5EF','Foam'],['#B2A7F4','Iris']]},tech:{bold:[['#101820','Carbon'],['#00A3FF','Signal blue'],['#E6F2FA','Mist'],['#C5FF4A','Volt']],calm:[['#25394A','Slate blue'],['#88B7D1','Sky'],['#F0F5F7','Frost'],['#62777F','Steel']],warm:[['#43363A','Graphite'],['#E0A077','Copper'],['#F5ECE4','Porcelain'],['#AB7065','Rose']],future:[['#101124','Deep space'],['#7A7BFF','Indigo'],['#E8E9FF','Haze'],['#45E3D2','Neon mint']]},home:{bold:[['#24352D','Pine'],['#E1A74B','Marigold'],['#F3EADA','Canvas'],['#B94B37','Terracotta']],calm:[['#667567','Sage'],['#D6CBB6','Linen'],['#F2EFE7','Plaster'],['#9A806A','Wood']],warm:[['#704E3E','Walnut'],['#D7A47D','Ochre'],['#F5E9D6','Warm white'],['#B26B4C','Rust']],future:[['#223B55','Denim'],['#73BDE3','Air'],['#EFF6F7','Shell'],['#C5A4E8','Wisteria']]},other:{bold:[['#162A3A','Ink blue'],['#13B8FF','Bright blue'],['#F1F5F7','Cloud'],['#FFB84D','Spark']],calm:[['#34434A','Graphite'],['#A5BDC4','Mist'],['#F1F4F2','Porcelain'],['#738A8D','Mineral']],warm:[['#62443A','Bark'],['#DFA378','Amber'],['#F6ECE1','Parchment'],['#A76852','Brick']],future:[['#181737','Cosmos'],['#897BFF','Ultraviolet'],['#F1F0FF','Starlight'],['#46DEC7','Quantum mint']]}};const words={cafe:{tag:'Make everyday taste memorable.',position:'A welcoming modern ritual with a distinct point of view.',direction:'Pair tactile lettering with ingredient-inspired shapes, candid photography, and a menu that feels as considered as the product.'},fashion:{tag:'Wear your own point of view.',position:'A confident label built around a clear signature and a sharper sense of self.',direction:'Use editorial type, bold crop choices, and a repeatable graphic device that makes each drop unmistakably yours.'},wellness:{tag:'Feel good in your own rhythm.',position:'A thoughtful wellbeing brand that makes care feel personal and approachable.',direction:'Balance generous space and gentle contrast with human portraits, sensory details, and clear benefit-led language.'},tech:{tag:'Make complex feel effortless.',position:'A focused digital brand that turns a useful idea into an experience people trust.',direction:'Build a crisp visual system around one recognizable signal, simple product moments, and plain-language proof.'},home:{tag:'Make room for better living.',position:'A dependable, design-aware service that brings more care to everyday spaces.',direction:'Use warm materials, calm structure, and real-life details to make the experience feel personal and dependable.'},other:{tag:'Give your next idea a clear shape.',position:'A distinctive brand with a memorable promise and room to grow.',direction:'Start with one ownable visual cue, a concise message, and a flexible system that works across web and social.'}};const vibes={bold:'High contrast, expressive scale, and a confident signature.',calm:'Quiet contrast, generous spacing, and a considered rhythm.',warm:'Soft edges, human details, and a welcoming voice.',future:'Precise geometry, luminous accents, and a forward-looking feel.'};labForm.addEventListener('submit',e=>{e.preventDefault();const brand=labForm.elements.brand.value.trim();if(!brand){labForm.elements.brand.focus();return}const industry=labForm.elements.industry.value,vibe=labForm.elements.vibe.value;const palette=palettes[industry][vibe];const data=words[industry];const escape=clean(brand);const swatches=palette.map(([hex,label])=>'<div class="lab-swatch" style="background:'+hex+'" role="img" aria-label="'+label+' '+hex+'"><span>'+hex+'</span></div>').join('');const brief='Brand: '+brand+'\nSpace: '+labForm.elements.industry.selectedOptions[0].text+'\nFeeling: '+labForm.elements.vibe.selectedOptions[0].text+'\nDirection: '+data.position+' '+data.direction;labOut.innerHTML='<div class="lab-result"><div class="lab-result-top"><span class="lab-kicker">A first spark for</span><span class="lab-badge">Concept starter</span></div><h3>'+escape+'</h3><p class="lab-description">'+data.position+'</p><div class="lab-palette" aria-label="Suggested color palette">'+swatches+'</div><div class="lab-direction"><strong>Possible tagline</strong><p>'+data.tag+'</p></div><div class="lab-direction"><strong>Visual direction · '+labForm.elements.vibe.selectedOptions[0].text+'</strong><p>'+vibes[vibe]+' '+data.direction+'</p></div><p class="lab-note">A quick starting point made in your browser, not a finished identity.</p><button type="button" class="btn btn-secondary lab-copy">Copy concept</button><a class="btn btn-primary lab-cta" href="/contact/?source=jar-lab&brand='+encodeURIComponent(brand)+'">Refine this with us <span aria-hidden="true"></span></a></div>';const copyBtn=labOut.querySelector('.lab-copy');copyBtn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(brief);copyBtn.textContent='Copied'}catch{copyBtn.textContent='Select and copy the concept'}})})}const form=document.querySelector('#contact-form');if(form){
const status=form.querySelector('#form-status');const WA='447311102182',EM='sanaullahyasir7@gmail.com';
const svcMap={branding:'Branding',websites:'Web development',apps:'App development',seo:'SEO','ai-agents':'AI agents',ads:'Google & Meta ads',custom:'A mix of these'};
const planToSvc={Branding:'Branding',Websites:'Web development',Apps:'App development',SEO:'SEO',Ads:'Google & Meta ads','AI agents':'AI agents'};
const selByText=(sel,txt)=>{if(!sel||!txt)return;const o=[...sel.options].find(o=>o.text===txt);if(o)sel.value=o.value||o.text};
const chip=document.getElementById('plan-chip');
const showChip=()=>{const pl=form.elements.plan;if(!chip||!pl)return;const t=pl.value;chip.hidden=!t;if(t)chip.querySelector('b').textContent=t};
try{const q=new URLSearchParams(location.search);selByText(form.elements.service,svcMap[q.get('service')]);selByText(form.elements.plan,q.get('plan'));showChip();const lb=(q.get('brand')||'').slice(0,80);if(lb&&!form.elements.business.value)form.elements.business.value='I tried the Jar Lab with the name "'+lb+'". '}catch(e){}
if(form.elements.plan)form.elements.plan.addEventListener('change',()=>{const t=form.elements.plan.value;const k=t.split(' — ')[0];if(planToSvc[k])selByText(form.elements.service,planToSvc[k]);showChip()});
let sending=false;
form.addEventListener('submit',async e=>{e.preventDefault();if(sending)return;const via=(e.submitter&&e.submitter.value)||'email';let valid=true;
form.querySelectorAll('[required]').forEach(field=>{const error=field.closest('.field').querySelector('.error');let message='';if(!field.value.trim())message='This field is required.';else if(field.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value))message='Enter a valid email address.';if(error){if(!error.id)error.id=field.id+'-error';error.textContent=message;field.setAttribute('aria-describedby',error.id)}field.setAttribute('aria-invalid',String(!!message));if(message)valid=false});
if(!valid){status.textContent='Please check the highlighted fields.';status.className='form-status failure';form.querySelector('[aria-invalid="true"]')?.focus();return}
form.querySelectorAll('[aria-invalid]').forEach(f=>f.removeAttribute('aria-invalid'));
if(form.elements._honey&&form.elements._honey.value)return;
const v=n=>(form.elements[n]&&form.elements[n].value||'').trim();const name=[v('firstName'),v('lastName')].filter(Boolean).join(' ');const svc=form.elements.service;const service=svc&&svc.selectedOptions[0]?svc.selectedOptions[0].text:'';const plan=v('plan');
const lines=['Hi Design Jars, I would like to book a call.','','Name: '+name,'Email: '+v('email')];if(v('phone'))lines.push('Phone: '+v('phone'));if(v('region'))lines.push('Region: '+v('region'));if(v('website'))lines.push('Website: '+v('website'));lines.push('Service: '+service);if(plan)lines.push('Plan: '+plan);lines.push('','About my business:',v('business'));const text=lines.join('\n');
const touch=window.matchMedia('(pointer: coarse)').matches;const subject='New enquiry: '+(plan||service)+' — '+(name||'website');
if(via==='whatsapp'){if(touch){location.href='https://wa.me/'+WA+'?text='+encodeURIComponent(text)}else{location.href='whatsapp://send?phone='+WA+'&text='+encodeURIComponent(text)}status.innerHTML='Your message is ready in WhatsApp. Press <b>Send</b> there.'+(touch?'':' WhatsApp app didn’t open? <a href="https://web.whatsapp.com/send?phone='+WA+'&amp;text='+encodeURIComponent(text)+'" target="dj-whatsapp" rel="noopener">Use WhatsApp Web</a>.');status.className='form-status success';return}
sending=true;const btn=e.submitter;if(btn){btn.disabled=true;btn.classList.add('is-sending')}status.textContent='Sending…';status.className='form-status';
const fallback=()=>{const g='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(EM)+'&su='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text);const m='mailto:'+EM+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text);status.innerHTML='We couldn’t send it automatically. <a href="'+(touch?m:g)+'" target="dj-gmail" rel="noopener">Send it from your email</a> or use WhatsApp instead.';status.className='form-status failure'};
let slow;try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),45000);slow=setTimeout(()=>{status.textContent='Still sending, this can take up to a minute. Please keep this page open.'},8000);
const r=await fetch('https://formsubmit.co/ajax/6420233e840c4ca61b0a68810f8c9ecf',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},signal:ctl.signal,body:JSON.stringify({Name:name,Email:v('email'),Phone:v('phone'),Region:v('region'),Website:v('website'),Service:service,Plan:plan||'Not chosen','About the business':v('business'),_subject:subject,_replyto:v('email'),_template:'table',_captcha:'false',_autoresponse:'Thank you for contacting Design Jars. We have your inquiry and will reply within 24 hours to set up a free 30-minute call. If it is urgent, message us on WhatsApp: +44 7311 102182.'})});
clearTimeout(t);clearTimeout(slow);const d=await r.json().catch(()=>({}));
if(r.ok&&String(d.success)==='true'){const panel=form.querySelector('.send-panel');const first=v('firstName')||'there';panel.innerHTML='<div class="sent-ok" tabindex="-1"><span class="sent-ic" aria-hidden="true">✓</span><p class="send-title">Thank you, '+first.replace(/[<>&"]/g,'')+'. Your inquiry is in.</p><p class="send-sub">We’ll email you at <b>'+v('email').replace(/[<>&"]/g,'')+'</b> within 24 hours to book your free call. Need it faster? <a href="https://wa.me/'+WA+'" target="_blank" rel="noopener noreferrer">WhatsApp us</a>.</p></div>';panel.querySelector('.sent-ok').focus();form.querySelectorAll('input,select,textarea').forEach(f=>f.disabled=true)}else fallback()}catch(err){clearTimeout(slow);fallback()}finally{sending=false;if(btn){btn.disabled=false;btn.classList.remove('is-sending')}}})}})();

/* Pricing: currency toggle and entrance motion */
(() => {
  const sec = document.querySelector('.pricing');
  const box = sec && sec.querySelector('.cur-toggle');
  if (!box) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btns = box.querySelectorAll('button');
  const fmt = n => Number(n).toLocaleString('en-US');
  let cur = 'usd';
  const paint = () => document.querySelectorAll('.pz[data-usd]').forEach(el => {
    el.querySelector('.cur').textContent = cur === 'gbp' ? '\u00a3' : '$';
    el.querySelector('.amt').textContent = fmt(el.dataset[cur]);
  });
  const set = (c, animate) => {
    cur = c;
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cur === c)));
    try { localStorage.setItem('dj-cur', c); } catch (e) {}
    if (!animate || reduce) return paint();
    const els = document.querySelectorAll('.pz[data-usd]');
    els.forEach(el => el.classList.add('swap'));
    setTimeout(() => { paint(); els.forEach(el => el.classList.remove('swap')); }, 220);
  };
  try {
    const saved = localStorage.getItem('dj-cur');
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (saved) cur = saved;
    else if (tz === 'Europe/London' || /^en-GB/i.test(navigator.language || '')) cur = 'gbp';
  } catch (e) {}
  btns.forEach(b => b.addEventListener('click', () => set(b.dataset.cur, true)));
  set(cur, false);
  if (reduce || !('IntersectionObserver' in window)) return;
  sec.querySelectorAll('.pc').forEach((c, i) => {
    c.style.setProperty('--i', i % 3 + Math.floor(i / 3));
    c.querySelectorAll('.pc-inc li').forEach((li, j) => li.style.setProperty('--j', j));
  });
  sec.classList.add('pr-ready');
  const countUp = () => sec.querySelectorAll('.pc-from .pz').forEach((el, i) => {
    const amt = el.querySelector('.amt'); const end = Number(el.dataset[cur]);
    const delay = (i % 3 + Math.floor(i / 3)) * 110 + 250; const dur = 1100;
    amt.textContent = '0';
    setTimeout(() => {
      const t0 = performance.now();
      const tick = t => { const k = Math.min(1, (t - t0) / dur); const v = end * (1 - Math.pow(1 - k, 3));
        amt.textContent = fmt(k < 1 ? Math.round(v / 10) * 10 : end); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }, delay);
  });
  const io = new IntersectionObserver(es => {
    if (es.some(e => e.isIntersecting)) { io.disconnect(); sec.classList.add('pr-on'); countUp(); }
  }, { threshold: 0.08, rootMargin: '0px 0px -10% 0px' });
  io.observe(sec.querySelector('.pc-grid'));
})();
/* Pages with prices but no currency toggle: match visitor currency */
(() => {
  if (document.querySelector('.pricing .cur-toggle')) return;
  const els = document.querySelectorAll('.pz[data-gbp]');
  if (!els.length) return;
  let cur = 'usd';
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    cur = localStorage.getItem('dj-cur') || ((tz === 'Europe/London' || /^en-GB/i.test(navigator.language || '')) ? 'gbp' : 'usd');
  } catch (e) {}
  if (cur !== 'gbp') return;
  els.forEach(el => {
    el.querySelector('.cur').textContent = '\u00a3';
    el.querySelector('.amt').textContent = Number(el.dataset.gbp).toLocaleString('en-US');
  });
})();
/* Services pricing strip: match visitor currency */
(() => {
  const p = document.querySelector('.pr-strip-p');
  if (!p) return;
  let cur = 'usd';
  try {
    const saved = localStorage.getItem('dj-cur');
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    cur = saved || ((tz === 'Europe/London' || /^en-GB/i.test(navigator.language || '')) ? 'gbp' : 'usd');
  } catch (e) {}
  p.textContent = (cur === 'gbp' ? '£' : '$') + Number(p.dataset[cur]).toLocaleString('en-US');
})();
