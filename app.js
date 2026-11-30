(function(){
const D=window.SITE, $=s=>document.querySelector(s);
const canHover=matchMedia('(hover:hover) and (pointer:fine)').matches;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cls=e=>e.replace(/ /g,'-');const sc=e=>e.split(' ')[0]==='NO'?'NO':cls(e);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// relógio
const clk=()=>{const d=new Date();$('#clock').textContent=d.toLocaleTimeString('pt-BR')};clk();setInterval(clk,1000);

// método em camadas (HTML, texto real e legível)
function metodo(full){
  const C=D.operacao.camadas,P=D.operacao.postos;
  return `<ol class="metodo${full?' full':''}" aria-label="Método da operação, em cinco camadas">`+C.map((c,i)=>`<li class="band b${i+1}"><b>${String(i+1).padStart(2,'0')} ${esc(c.k)}</b><span>${esc(c.t)}</span>`+(c.chips?`<em class="chips">${P.map(p=>`<i>${esc(p[0])}</i>`).join('')}</em>`:'')+`</li>`).join('')+`</ol>`;
}

// estado
const todos=[D.operacao].concat(D.projetos);
const wall=$('#wall'),tiles=[];
function tag(p){const c=sc(p.estado);return `<div class="tag"><span class="${c}"><i class="dot"></i>${p.cam} · ${esc(p.nome)}</span><span class="st ${c}">${p.estado}</span></div>`}
function mk(p){
  const t=document.createElement('article');t.className='tile scan'+(p.tipo==='ops'?' big':'');t.dataset.id=p.id;let inner='';
  const selo=p.selo?`<span class="selo">${esc(p.selo)}</span>`:'';
  if(p.tipo==='iframe'){inner=(p.poster?`<img class="poster" src="${p.poster}" alt="" loading="lazy" decoding="async">`:`<div class="vazio"><div><b>${esc(p.posterLabel||p.nome)}</b>${canHover?'carregando…':'toque para abrir'}</div></div>`)+`<iframe title="${esc(p.nome)} (visualização ao vivo)" data-src="${p.link}" tabindex="-1" sandbox="allow-scripts allow-same-origin allow-popups allow-forms" referrerpolicy="no-referrer"></iframe>`+selo}
  else if(p.tipo==='celular'){const f=p.ficha;t.classList.add('cel');inner=`<div class="celbox"><div class="phone"><img class="poster" src="${p.poster}" alt="Tela inicial do app" loading="lazy"><iframe data-w="390" title="${esc(p.nome)} (app clicável)" data-src="${p.link}" tabindex="-1" referrerpolicy="no-referrer"></iframe></div><div class="txt"><h3>${esc(p.nome)}</h3><p>${esc(f.o)}</p></div></div>`}
  else if(p.tipo==='slides'){inner=p.slides.map((s,i)=>`<img class="slide${i?'':' on'}" src="${s}" alt="${esc(p.alt[i]||'')}" loading="lazy" decoding="async">`).join('')}
  else if(p.tipo==='ops'){inner=`<div class="opsbox">${metodo(false)}<div class="micro"><p>${esc(D.micro)}</p><small>${D.operacao.cam} · agentes de IA no Claude Code</small></div></div>`}
  else {inner=`<div class="vazio"><div><b>SEM SINAL</b>${esc(p.falta||'')}</div></div>`}
  t.innerHTML=inner+`<span class="abrir" aria-hidden="true">abrir ↗</span>`+tag(p);
  t.tabIndex=0;t.setAttribute('role','button');t.setAttribute('aria-label','Abrir '+p.nome+', '+p.estado.toLowerCase());
  t.addEventListener('click',()=>openZ(p,t));
  t.addEventListener('keydown',e=>{if(e.target===t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openZ(p,t)}});
  return t}
todos.forEach(p=>{const t=mk(p);wall.appendChild(t);tiles.push([p,t])});
// escala dos iframes + carga sob demanda
function fit(t){const f=t.querySelector('iframe');if(!f)return;const c=f.dataset.w?f.parentElement:t;f.style.transform='scale('+(c.clientWidth/(+f.dataset.w||1280))+')'}
const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const f=e.target.querySelector('iframe');
  if(f&&canHover&&!f.src){f.src=f.dataset.src;f.addEventListener('load',()=>f.classList.add('ready'),{once:true})}io.unobserve(e.target)}),{rootMargin:'150px'});
tiles.forEach(([p,t])=>{fit(t);ro.observe(t);io.observe(t);
  if(p.tipo==='slides'&&!reduce){let i=0;const s=t.querySelectorAll('.slide');setInterval(()=>{if(document.hidden)return;s[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on')},2800)}});

// zoom
let last=null;const Z=$('#zoom'),S=$('#stage');
function openZ(p,from){last=from;const f=p.ficha||{};let st='';
  if(p.tipo==='iframe')st=`<iframe src="${p.link}" title="${esc(p.nome)}" referrerpolicy="no-referrer"></iframe>`+(p.selo?`<span class="selo">${esc(p.selo)}</span>`:'');
  else if(p.tipo==='celular')st=`<div class="celzoom"><div class="phone big"><iframe data-w="390" src="${p.link}" title="${esc(p.nome)} (app clicável)" referrerpolicy="no-referrer"></iframe></div><div class="txt"><h3>${esc(p.nome)}</h3><p>${esc(f.o)}</p></div></div>`;
  else if(p.tipo==='slides')st=`<div class="strip" tabindex="0" aria-label="Telas de ${esc(p.nome)}">${p.slides.map((s,i)=>`<img src="${s}" alt="${esc(p.alt[i]||'')}">`).join('')}</div>`;
  else if(p.tipo==='ops')st=`<div class="opsbig">${metodo(true)}</div>`;
  else st=`<div class="vazio" style="position:relative;height:100%"><div><b>SEM SINAL</b>${esc(p.falta||'')}</div></div>`;
  S.innerHTML=st;$('#zt').textContent=p.nome;
  $('#zm').innerHTML=`${p.cam} · <span class="${sc(p.estado)}">${p.estado}</span>`;
  let d=`<dt>O que é</dt><dd>${esc(f.o||'')}</dd>${f.obj?`<dt>${p.tipo==='ops'?'O que faz':'Objetivo'}</dt><dd>${esc(f.obj)}</dd>`:''}`;
  if(f.como)d+=`<dt>Como funciona</dt><dd>${esc(f.como)}</dd>`;
  if(f.num)d+=`<dt>Números</dt><dd>${esc(f.num)}</dd>`;
  if((f.fez||[]).length)d+=`<dt>O que a IA fez</dt><dd><ul>${f.fez.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></dd>`;
  if(f.ferr)d+=`<dt>Ferramentas</dt><dd>${esc(f.ferr)}</dd>`;
  $('#zd').innerHTML=d;
  $('#zl').innerHTML=p.link?`<a href="${p.link}" target="_blank" rel="noopener noreferrer">abrir em nova aba ↗</a>`+(p.estado==='EM TESTE'?' <span class="meta">(versão em teste)</span>':''):'';
  if(p.tipo==='celular'){$('#zd').innerHTML='';}
  Z.classList.add('on');document.body.style.overflow='hidden';$('#back').focus();fitZ()}
let zro;function fitZ(){const f=S.querySelector('iframe[data-w]');if(zro)zro.disconnect();if(!f)return;const g=()=>{f.style.transform='scale('+(f.parentElement.clientWidth/390)+')'};g();zro=new ResizeObserver(g);zro.observe(f.parentElement)}

function closeZ(){Z.classList.remove('on');S.innerHTML='';document.body.style.overflow='';if(last)last.focus()}
$('#back').onclick=closeZ;
addEventListener('keydown',e=>{if(!Z.classList.contains('on'))return;if(e.key==='Escape')closeZ();
  if(e.key==='Tab'){const f=[...Z.querySelectorAll('button,a,[tabindex="0"],iframe')];if(!f.length)return;const i=f.indexOf(document.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
})();
