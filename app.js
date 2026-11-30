(function(){
const D=window.SITE, $=s=>document.querySelector(s);
const canHover=matchMedia('(hover:hover) and (pointer:fine)').matches;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cls=e=>e.replace(/ /g,'-');const sc=e=>e.split(' ')[0]==='NO'?'NO':cls(e);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// relógio
const clk=()=>{const d=new Date();$('#clock').textContent=d.toLocaleTimeString('pt-BR')};clk();setInterval(clk,1000);

// cena da operação (SVG)
function scene(){
  const P=D.operacao.postos,cx=320,cy=210,rx=235,ry=158;let w='',n='';
  P.forEach((p,i)=>{const a=-Math.PI/2+i*2*Math.PI/P.length,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);
    w+=`<path class="wire" d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" style="animation-delay:${(i*.2).toFixed(1)}s"/>`;
    n+=`<g class="desk"><rect x="${(x-72).toFixed(1)}" y="${(y-16).toFixed(1)}" width="144" height="32" rx="3"/><circle class="led" cx="${(x-62).toFixed(1)}" cy="${(y-6).toFixed(1)}" r="2.6" style="animation-delay:${(i*.35).toFixed(1)}s"/><text x="${(x-54).toFixed(1)}" y="${(y-3).toFixed(1)}">${esc(p[0].length>27?p[0].slice(0,26)+'…':p[0])}</text><text x="${(x-54).toFixed(1)}" y="${(y+9).toFixed(1)}" style="fill:#7fbf9c;font-size:8px">${esc(p[1].length>30?p[1].slice(0,29)+'…':p[1])}</text></g>`});
  return `<svg viewBox="0 0 640 420" role="img" aria-label="Escritório de agentes: uma coordenação no centro ligada a dez postos de especialistas">${w}<g class="hub"><rect x="256" y="192" width="128" height="36" rx="3"/><text x="320" y="214" text-anchor="middle">COORDENAÇÃO</text></g>${n}</svg>`;
}

// estado
const todos=[D.operacao].concat(D.projetos);
const wall=$('#wall'),tiles=[];
function tag(p){const c=sc(p.estado);return `<div class="tag"><span class="${c}"><i class="dot"></i>${p.cam} · ${esc(p.nome)}</span><span class="st ${c}">${p.estado}</span></div>`}
function mk(p){
  const t=document.createElement('article');t.className='tile scan'+(p.tipo==='ops'?' big':'');t.dataset.id=p.id;let inner='';
  const selo=p.selo?`<span class="selo">${esc(p.selo)}</span>`:'';
  if(p.tipo==='iframe'){inner=(p.poster?`<img class="poster" src="${p.poster}" alt="" loading="lazy" decoding="async">`:`<div class="vazio"><div><b>${esc(p.posterLabel||p.nome)}</b>${canHover?'carregando…':'toque em ampliar para abrir'}</div></div>`)+`<iframe title="${esc(p.nome)} (visualização ao vivo)" data-src="${p.link}" tabindex="-1" sandbox="allow-scripts allow-same-origin allow-popups allow-forms" referrerpolicy="no-referrer"></iframe>`+selo}
  else if(p.tipo==='celular'){const f=p.ficha;t.classList.add('cel');inner=`<div class="celbox"><div class="phone"><img class="poster" src="${p.poster}" alt="Tela inicial do app" loading="lazy"><iframe data-w="390" title="${esc(p.nome)} (app clicável)" data-src="${p.link}" tabindex="-1" referrerpolicy="no-referrer"></iframe></div><div class="txt"><h3>${esc(p.nome)}</h3><p>${esc(f.o)}</p><p><b>Como foi criado.</b> ${esc(f.fez[0])} ${esc(f.fez[2]||'')}</p><p class="av">${esc(f.aviso)}</p></div></div>`}
  else if(p.tipo==='slides'){inner=p.slides.map((s,i)=>`<img class="slide${i?'':' on'}" src="${s}" alt="${esc(p.alt[i]||'')}" loading="lazy" decoding="async">`).join('')}
  else if(p.tipo==='ops'){inner=`<div class="opsbox">${scene()}<div class="micro"><p>${esc(D.micro)}</p><small>${D.operacao.cam} · agentes de IA no Claude Code</small></div></div>`}
  else {inner=`<div class="vazio"><div><b>SEM SINAL</b>${esc(p.falta||'')}</div></div>`}
  t.innerHTML=inner+`<button class="zb" type="button" aria-label="Ampliar ${esc(p.nome)}">ampliar ⤢</button>`+tag(p);
  t.querySelector('.zb').onclick=e=>{e.stopPropagation();openZ(p,e.currentTarget)};
  t.addEventListener('click',e=>{if(e.target.tagName!=='IFRAME')openZ(p,t.querySelector('.zb'))});
  return t}
todos.forEach(p=>{const t=mk(p);wall.appendChild(t);tiles.push([p,t])});
const bar=document.createElement('div');bar.className='bar';
const cnt=e=>D.projetos.filter(p=>p.estado===e).length;
bar.innerHTML=`<span><b>${document.querySelectorAll('.tile').length}</b> câmeras</span><span class="NO">● ${cnt('NO AR')} no ar</span><span class="EM-TESTE">● ${cnt('EM TESTE')} em teste</span><span class="ENTREGUE">● ${cnt('ENTREGUE')} entregue</span>${cnt('EM CONSTRUÇÃO')?`<span class="EM-CONSTRUÇÃO">● ${cnt('EM CONSTRUÇÃO')} em construção</span>`:''}<span>passe o mouse para rolar · “ampliar” abre a ficha</span>`;
wall.appendChild(bar);

// escala dos iframes + carga sob demanda
function fit(t){const f=t.querySelector('iframe');if(!f)return;const c=f.dataset.w?f.parentElement:t;f.style.transform='scale('+(c.clientWidth/(+f.dataset.w||1280))+')'}
const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const f=e.target.querySelector('iframe');
  if(f&&canHover&&!f.src){f.src=f.dataset.src;f.addEventListener('load',()=>f.classList.add('ready'),{once:true})}io.unobserve(e.target)}),{rootMargin:'150px'});
tiles.forEach(([p,t])=>{fit(t);ro.observe(t);io.observe(t);
  if((p.tipo==='iframe'||p.tipo==='celular')&&canHover){let h;t.addEventListener('mouseenter',()=>{h=setTimeout(()=>t.classList.add('live'),300)});t.addEventListener('mouseleave',()=>{clearTimeout(h);t.classList.remove('live')})}
  if(p.tipo==='slides'&&!reduce){let i=0;const s=t.querySelectorAll('.slide');setInterval(()=>{if(document.hidden)return;s[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on')},2800)}});

// zoom
let last=null;const Z=$('#zoom'),S=$('#stage');
function openZ(p,from){last=from;const f=p.ficha||{};let st='';
  if(p.tipo==='iframe')st=`<iframe src="${p.link}" title="${esc(p.nome)}" referrerpolicy="no-referrer"></iframe>`+(p.selo?`<span class="selo">${esc(p.selo)}</span>`:'');
  else if(p.tipo==='celular')st=`<div class="celzoom"><div class="phone big"><iframe data-w="390" src="${p.link}" title="${esc(p.nome)} (app clicável)" referrerpolicy="no-referrer"></iframe></div><div class="txt"><h3>${esc(p.nome)}</h3><dl><dt>O que é</dt><dd>${esc(f.o)}</dd><dt>Como foi criado</dt><dd><ul>${f.fez.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></dd><dt>Para que serve</dt><dd>${esc(f.obj)}</dd></dl><p class="av">${esc(f.aviso)}</p></div></div>`;
  else if(p.tipo==='slides')st=`<div class="strip" tabindex="0" aria-label="Telas de ${esc(p.nome)}">${p.slides.map((s,i)=>`<img src="${s}" alt="${esc(p.alt[i]||'')}">`).join('')}</div>`;
  else if(p.tipo==='ops')st=`<div class="opsbig">${scene()}</div>`;
  else st=`<div class="vazio" style="position:relative;height:100%"><div><b>SEM SINAL</b>${esc(p.falta||'')}</div></div>`;
  S.innerHTML=st;$('#zt').textContent=p.nome;
  $('#zm').innerHTML=`${p.cam} · <span class="${sc(p.estado)}">${p.estado}</span>`;
  let d=`<dt>O que é</dt><dd>${esc(f.o||'')}</dd><dt>${p.tipo==='ops'?'O que faz':'Objetivo'}</dt><dd>${esc(f.obj||'')}</dd>`;
  if(f.como)d+=`<dt>Como funciona</dt><dd>${esc(f.como)}</dd>`;
  if(f.num)d+=`<dt>Números</dt><dd>${esc(f.num)}</dd>`;
  if((f.fez||[]).length)d+=`<dt>O que a IA fez</dt><dd><ul>${f.fez.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></dd>`;
  if(f.aviso)d+=`<dt>Aviso</dt><dd>${esc(f.aviso)}</dd>`;
  if(f.ferr)d+=`<dt>Ferramentas</dt><dd>${esc(f.ferr)}</dd>`;
  if(p.tipo==='ops')d+=`<dt>Postos</dt><dd><ul class="agents">${D.operacao.postos.map(a=>`<li>${esc(a[0])}<span>${esc(a[1])}</span></li>`).join('')}</ul></dd>`;
  $('#zd').innerHTML=d;
  $('#zl').innerHTML=p.link?`<a href="${p.link}" target="_blank" rel="noopener noreferrer">abrir em nova aba ↗</a>`+(p.estado==='EM TESTE'?' <span class="meta">(versão em teste)</span>':''):'';
  if(p.tipo==='celular'){$('#zd').innerHTML=f.aviso?`<dt>Aviso</dt><dd>${esc(f.aviso)}</dd>`:'';}
  Z.classList.add('on');document.body.style.overflow='hidden';$('#back').focus();fitZ()}
let zro;function fitZ(){const f=S.querySelector('iframe[data-w]');if(zro)zro.disconnect();if(!f)return;const g=()=>{f.style.transform='scale('+(f.parentElement.clientWidth/390)+')'};g();zro=new ResizeObserver(g);zro.observe(f.parentElement)}

function closeZ(){Z.classList.remove('on');S.innerHTML='';document.body.style.overflow='';if(last)last.focus()}
$('#back').onclick=closeZ;
addEventListener('keydown',e=>{if(!Z.classList.contains('on'))return;if(e.key==='Escape')closeZ();
  if(e.key==='Tab'){const f=[...Z.querySelectorAll('button,a,[tabindex="0"],iframe')];if(!f.length)return;const i=f.indexOf(document.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
})();
