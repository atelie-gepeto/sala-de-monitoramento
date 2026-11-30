(function(){
const D=window.SITE, $=s=>document.querySelector(s);
const canHover=matchMedia('(hover:hover) and (pointer:fine)').matches;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cls=e=>e.replace(/ /g,'-');const sc=e=>e.split(' ')[0]==='NO'?'NO':cls(e);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// relógio
const clk=()=>{const d=new Date();$('#clock').textContent=d.toLocaleTimeString('pt-BR')};clk();setInterval(clk,1000);

// fluxo visual da operação: biblioteca no centro, ciclo girando, agentes em órbita
function orbit(mini){
  const N=D.operacao.curtos,vw=mini?340:520,vh=mini?300:430,cx=vw/2,cy=mini?150:212,R=mini?118:150,r1=mini?74:82,rc=mini?40:44;
  let g='',e='',n='',p='';
  N.forEach((nm,i)=>{const an=-Math.PI/2+i*2*Math.PI/N.length,x=cx+R*Math.cos(an),y=cy+R*Math.sin(an);
    e+=`<line class="wire" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" style="animation-delay:${(i*.2).toFixed(1)}s"/>`;
    if(!reduce)p+=`<circle r="2.6" fill="#7dffb4"><animateMotion dur="3.2s" begin="${(i*.32).toFixed(2)}s" repeatCount="indefinite" path="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}"/></circle>`;
    let lab='';if(!mini){const dx=x-cx;let tx,ty,anc;if(Math.abs(dx)<6){anc='middle';tx=x;ty=y+(y<cy?-14:22)}else if(dx>0){anc='start';tx=x+13;ty=y+4}else{anc='end';tx=x-13;ty=y+4}
      lab=`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anc}">${esc(nm)}</text>`}
    n+=`<g class="onode"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${mini?6:7}" style="animation-delay:${(i*.35).toFixed(1)}s"/>${lab}</g>`});
  // anel do ciclo (5 fases) girando; números ficam em pé
  const rot=reduce?'':`<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="48s" repeatCount="indefinite"/>`;
  let ph='';for(let k=0;k<5;k++){const an=-Math.PI/2+k*2*Math.PI/5,x=cx+r1*Math.cos(an),y=cy+r1*Math.sin(an);
    const cnt=reduce?'':`<animateTransform attributeName="transform" type="rotate" from="0 ${x.toFixed(1)} ${y.toFixed(1)}" to="-360 ${x.toFixed(1)} ${y.toFixed(1)}" dur="48s" repeatCount="indefinite"/>`;
    ph+=`<g class="ophase"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10"/><text x="${x.toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle">${k+1}${cnt}</text></g>`}
  return `<svg class="orbit" viewBox="0 0 ${vw} ${vh}" role="img" aria-label="Mapa da operação: a biblioteca de métodos no centro, um ciclo de cinco fases girando em volta e dez agentes especialistas ligados a ela">${e}<circle cx="${cx}" cy="${cy}" r="${r1}" class="oring"/>${p}<g>${rot}${ph}</g>${n}<g class="ocore"><circle cx="${cx}" cy="${cy}" r="${rc}"/><text x="${cx}" y="${cy-1}" text-anchor="middle">BIBLIOTECA</text><text x="${cx}" y="${cy+13}" text-anchor="middle" class="sub">de métodos</text></g>${mini?`<text x="${cx}" y="${vh-8}" text-anchor="middle" class="sub">10 agentes · ciclo de 5 fases</text>`:''}</svg>`;
}
const mq=matchMedia('(max-width:640px)');

// zoom da operação: página rolável (ciclo, em volta, camadas)
function opsPage(){
  const O=D.operacao,C=O.ciclo,f=O.ficha;
  return `<div class="opspage"><header class="oph"><div class="opgraph">${orbit(false)}</div><div><h2>${esc(C.titulo)}</h2><p>${esc(f.o)}</p></div></header>
  <section><h3>O ciclo</h3><ol class="ciclo">${C.passos.map((s,i)=>`<li><span class="cn">${i+1}</span><b>${esc(s.k)}</b><span>${esc(s.t)}</span></li>`).join('')}</ol><p class="volta">↻ e o ciclo recomeça no próximo caso</p></section>
  <section><h3>O que gira em volta</h3><ul class="volta4">${C.volta.map(s=>`<li><b>${esc(s.k)}</b><span>${esc(s.t)}</span></li>`).join('')}</ul></section>
  <section><h3>As camadas</h3><ol class="camadas">${O.camadas.map((c,i)=>`<li class="c${i+1}"><b>${String(i+1).padStart(2,'0')} ${esc(c.k)}</b><span>${esc(c.t)}</span>${c.chips?`<em class="chips">${O.postos.map(p=>`<i>${esc(p[0])}</i>`).join('')}</em>`:''}</li>`).join('')}</ol></section>
  <p class="fecho">${esc(C.fecho)}</p><p class="onum">${esc(f.num||'')}</p></div>`;
}

// estado
const todos=[D.operacao].concat(D.projetos);
const wall=$('#wall'),tiles=[];
function tag(p){const c=sc(p.estado);return `<button type="button" class="tag" aria-label="Abrir ${esc(p.nome)} em tela cheia, ${esc(p.estado.toLowerCase())}"><span class="${c}"><i class="dot"></i>${p.cam} · ${esc(p.nome)}</span><span class="st ${c}">${p.estado} · abrir ↗</span></button>`}
function mk(p){
  const t=document.createElement('article');t.className='tile'+(p.tipo==='ops'?' big':'');t.dataset.id=p.id;let inner='';
  const selo=p.selo?`<span class="selo">${esc(p.selo)}</span>`:'';
  if(p.tipo==='iframe'){inner=(p.poster?`<img class="poster" src="${p.poster}" alt="" loading="lazy" decoding="async">`:`<div class="vazio"><div><b>${esc(p.posterLabel||p.nome)}</b>${canHover?'carregando…':'toque para abrir'}</div></div>`)+`<iframe title="${esc(p.nome)} (visualização ao vivo)" data-src="${p.link}" tabindex="-1" sandbox="allow-scripts allow-same-origin allow-popups allow-forms" referrerpolicy="no-referrer"></iframe>`+selo}
  else if(p.tipo==='celular'){const f=p.ficha;t.classList.add('cel');inner=`<div class="celbox"><div class="phone"><img class="poster" src="${p.poster}" alt="Tela inicial do app" loading="lazy"><iframe data-w="390" title="${esc(p.nome)} (app clicável)" data-src="${p.link}" tabindex="-1" referrerpolicy="no-referrer"></iframe></div><div class="txt"><h3>${esc(p.nome)}</h3><p>${esc(f.o)}</p></div></div>`}
  else if(p.tipo==='slides'){inner=p.slides.map((s,i)=>`<img class="slide${i?'':' on'}" src="${s}" alt="${esc(p.alt[i]||'')}" loading="lazy" decoding="async">`).join('')}
  else if(p.tipo==='ops'){inner=`<div class="opsbox"><div class="opsfig">${orbit(mq.matches)}</div><div class="micro"><p>${esc(D.micro)}</p><small>${D.operacao.cam} · agentes de IA no Claude Code</small></div></div>`}
  else {inner=`<div class="vazio"><div><b>SEM SINAL</b>${esc(p.falta||'')}</div></div>`}
  t.innerHTML=inner+tag(p);
  t.querySelector('.tag').addEventListener('click',e=>{e.stopPropagation();openZ(p,e.currentTarget)});
  const interativo=(p.tipo==='iframe'||p.tipo==='celular');
  t.addEventListener('click',e=>{if(!interativo||!canHover)openZ(p,t.querySelector('.tag'))});
  return t}
todos.forEach(p=>{const t=mk(p);wall.appendChild(t);tiles.push([p,t])});
// escala dos iframes + carga sob demanda
function fit(t){const f=t.querySelector('iframe');if(!f)return;const c=f.dataset.w?f.parentElement:t;f.style.transform='scale('+(c.clientWidth/(+f.dataset.w||1280))+')'}
const ro=new ResizeObserver(es=>es.forEach(e=>fit(e.target)));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const f=e.target.querySelector('iframe');
  if(f&&canHover&&!f.src){f.src=f.dataset.src;f.addEventListener('load',()=>f.classList.add('ready'),{once:true})}io.unobserve(e.target)}),{rootMargin:'150px'});
tiles.forEach(([p,t])=>{fit(t);ro.observe(t);io.observe(t);
  if(p.tipo==='slides'&&!reduce){let i=0;const s=t.querySelectorAll('.slide');setInterval(()=>{if(document.hidden)return;s[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on')},2800)}});

mq.addEventListener('change',()=>{const el=document.querySelector('.opsfig');if(el)el.innerHTML=orbit(mq.matches)});
// zoom
let last=null;const Z=$('#zoom'),S=$('#stage');
function openZ(p,from){last=from;const f=p.ficha||{};let st='';
  if(p.tipo==='iframe')st=`<iframe src="${p.link}" title="${esc(p.nome)}" referrerpolicy="no-referrer"></iframe>`+(p.selo?`<span class="selo">${esc(p.selo)}</span>`:'');
  else if(p.tipo==='celular')st=`<div class="celzoom"><div class="phone big"><iframe data-w="390" src="${p.link}" title="${esc(p.nome)} (app clicável)" referrerpolicy="no-referrer"></iframe></div><div class="txt"><h3>${esc(p.nome)}</h3><p>${esc(f.o)}</p></div></div>`;
  else if(p.tipo==='slides')st=`<div class="strip" tabindex="0" aria-label="Telas de ${esc(p.nome)}">${p.slides.map((s,i)=>`<img src="${s}" alt="${esc(p.alt[i]||'')}">`).join('')}</div>`;
  else if(p.tipo==='ops')st=opsPage();
  else st=`<div class="vazio" style="position:relative;height:100%"><div><b>SEM SINAL</b>${esc(p.falta||'')}</div></div>`;
  S.innerHTML=st;$('#zt').textContent=p.nome;
  $('#zm').innerHTML=`${p.cam} · <span class="${sc(p.estado)}">${p.estado}</span>`;
  let d=`<dt>O que é</dt><dd>${esc(f.o||'')}</dd>${f.obj?`<dt>${p.tipo==='ops'?'O que faz':'Objetivo'}</dt><dd>${esc(f.obj)}</dd>`:''}`;
  if(f.como&&p.tipo!=='ops')d+=`<dt>Como funciona</dt><dd>${esc(f.como)}</dd>`;
  if(f.num&&p.tipo!=='ops')d+=`<dt>Números</dt><dd>${esc(f.num)}</dd>`;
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
