const $=s=>document.querySelector(s),el=(t,x)=>{const e=document.createElement(t);e.textContent=x;return e};
INTERESTS.forEach(i=>$('#interests').append(el('article',i)));
const {P,B}=DATA,K={f2:2,f3:3,f4:4};
for(const id in K)[...new Set(P.map(p=>p[K[id]]).filter(Boolean))].sort().forEach(v=>$('#'+id).append(el('option',v)));
function draw(){const q=$('#q').value.toLowerCase(),list=P.filter(p=>p[0].toLowerCase().includes(q)&&(!$('#sc').checked||p[7])&&Object.entries(K).every(([i,k])=>!$('#'+i).value||p[k]===$('#'+i).value));
$('#n').textContent=list.length?list.length+' of '+P.length+' entries':'No matches. Clear a filter to see more.';
$('#pubs').replaceChildren(...list.map(p=>{const li=el('li',''),t=el(p[6]?'a':'strong',p[0]);if(p[6])t.href=p[6];li.append(t,el('p',[p[1],p[2],p[5]].filter(Boolean).join(', ')));return li}))}
['q','f2','f3','f4','sc'].forEach(i=>$('#'+i).addEventListener('input',draw));draw();
B.forEach(b=>{const a=el('article',''),c=el('div',b[0].split(':')[0]);c.className='cover';a.append(c,el('h3',b[0]),el('p',[b[2],b[3],b[1]&&'ISBN '+b[1]].filter(Boolean).join('. ')));$('#shelf').append(a)});
[['13+','years in academia and industry'],[B.filter(b=>b[3]==='Published').length,'published books'],[7,'approved design registrations']].forEach(([n,t])=>{const a=el('article','');a.append(el('h3',n),el('p',t));$('#stats').append(a)});
const menu=$('#menu'),nav=$('#nav');menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)});
$('#theme').onclick=e=>{const d=document.documentElement.classList.toggle('dark');e.target.textContent=d?'Light mode':'Dark mode'};
$('#y').textContent=new Date().getFullYear();
