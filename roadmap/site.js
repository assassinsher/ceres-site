const $=s=>document.querySelector(s);
const shapes={
list:'<path d="m2 6 2 2 4-5m-6 14 2 2 4-5M12 6h10M12 17h10"/>',
shield:'<path d="M12 2 3.7 5.5V11c0 5 3.3 8.8 8.3 11 5-2.2 8.3-6 8.3-11V5.5L12 2z"/><path d="m8.4 12 2.2 2.2 5-5"/>',
edit:'<path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M17.5 3a2.4 2.4 0 0 1 3.5 3.5l-10 10L7 17l.5-4Z"/>',
moon:'<path d="M21 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
download:'<path d="M12 2v13m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4"/>',
search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16.3 16.3 5 5"/>',
check:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 2v6m10-6v6M3 11h18m-14 4h2m4 0h2"/>',
archive:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
chev:'<path d="m6 9 6 6 6-6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>'};
function svg(name){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">'+shapes[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon));
function read(k){try{return JSON.parse(localStorage.getItem('ceres-'+k))}catch{return null}}
function save(k,v){try{localStorage.setItem('ceres-'+k,JSON.stringify(v))}catch{}}
function theme(dark){document.documentElement.classList.toggle('dark',dark);$('#theme').innerHTML='<i>'+svg(dark?'sun':'moon')+'</i>';$('#theme').title=$('#theme').ariaLabel=dark?'Switch to light theme':'Switch to dark theme'}
function syncTheme(){theme(read('dark') ?? matchMedia('(prefers-color-scheme: dark)').matches)}
syncTheme();
window.addEventListener('pageshow',syncTheme);
$('#theme').onclick=()=>{const dark=!document.documentElement.classList.contains('dark');theme(dark);save('dark',dark)};
let seed=246;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
const sky=$('canvas').getContext('2d');
for(let i=0;i<600;i++){sky.fillStyle='rgba(255,255,255,'+(.1+rand()*.75)+')';sky.beginPath();sky.arc(1600*rand(),720*rand(),.4+rand()**4*1.7,0,7);sky.fill()}
const sections=Object.keys(releases),results=$('#results'),search=$('.find input'),expand=$('#expand');
let active,expanded=new Set();
function update(){expand.textContent=[...results.querySelectorAll('details')].every(d=>d.open)?'Collapse all':'Expand all'}
function render(){
 active=sections.find(t=>'#'+t.toLowerCase()===location.hash)||'Upcoming';
 const q=search.value.trim().toLowerCase();
 const match=x=>!q||('v'+x.v+' '+[x.title,x.desc,x.build,x.tag,x.ready,...x.body].join(' ')).toLowerCase().includes(q);
 const lists=Object.fromEntries(sections.map(t=>[t,releases[t].filter(match)]));
 let items=lists[active];
 $('nav').innerHTML=sections.map(t=>'<a href="#'+t.toLowerCase()+'" '+(t===active?'class="selected" aria-current="page"':'')+'>'+t+'<b>'+lists[t].length+'</b></a>').join('');
 $('#summary').textContent=q?items.length+' '+(items.length===1?'match':'matches')+' in '+active:({Upcoming:'Next on Android',Finished:'Published updates',Legacy:'Retired through 1.4 · History only'})[active];
 results.replaceChildren();expand.hidden=!items.length;expand.style.display=items.length?'':'none';
 if(!items.length){let empty=document.createElement('div');empty.className='empty';empty.innerHTML='<h2>No matches in '+active+'</h2><button>Clear search</button>';empty.lastChild.onclick=()=>{search.value='';render();search.focus()};results.append(empty)}
 for(let x of items){
 const el=document.createElement('details'),key=active+(x.tag||x.v);
 const medal=x===releases.Upcoming[0]?'Up next':x===releases.Finished[0]?'Current':x.proposed?'Proposed':'';
 if(medal && !x.proposed)el.className='first';
 el.innerHTML='<summary><span class="ver">'+(/^\d/.test(x.v)?'v':'')+x.v.replace('RC ', 'RC&nbsp;')+(x.code?'<small>Build '+x.code+'</small>':'')+'</span><i class="icon">'+svg(x.icon)+'</i><span class="copy"><span class="title">'+x.title+(medal?'<span class="tag">'+medal+'</span>':'')+'</span><span class="desc">'+x.desc+'</span></span><i class="toggle">'+svg('chev')+'</i></summary><div class="body"></div>';
 const body=el.lastChild;
 function add(tag,txt,parent=body){let node=document.createElement(tag);node.textContent=txt;parent.append(node);return node}
 add('h3',x.build||(x.v==='Scope'?'Design priorities':x.proposed?'Ideas to evaluate':'Planned changes'));x.body.forEach(p=>add('p',p));
 if(x.ready){let ready=add('div','');ready.className='ready';add('h3',x.build?'Verified':x.proposed?'How to test it':'Ready when',ready);add('p',x.ready,ready)}
 if(active==='Finished' && !x.bundled){let a=add('a','Release files and checksums');a.href='https://github.com/assassinsher/ceres-site/releases/tag/'+(x.tag || 'v'+(x.v.split('.').length===2?x.v+'.0':x.v)+'-beta.1')}
 el.open=expanded.has(key);
 el.ontoggle=()=>{if(!el.isConnected)return;if(el.open)expanded.add(key);else expanded.delete(key);update()};
 results.append(el)
 }
 update()
}
expand.onclick=()=>{const open=expand.textContent==='Expand all';results.querySelectorAll('details').forEach(el=>el.open=open);update()};
search.oninput=render;
window.onhashchange=render;
$('.current').onclick=()=>{search.value='';expanded.add('Finished'+(releases.Finished[0].tag||releases.Finished[0].v));if(location.hash==='#finished')render()};
render();
const dialog=$('dialog');
$('#check').onclick=()=>dialog.showModal();
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!dialog.open&&e.target!==search&&!e.ctrlKey&&!e.metaKey){e.preventDefault();search.focus()}});
let checked=new Set(read('done46')||[]);
let total=0;
for(let [section,items] of checks){let h=document.createElement('h3');h.textContent=section;$('#checklist').append(h);for(let s of items){const id=total++,label=document.createElement('label'),box=document.createElement('input');box.type='checkbox';box.checked=checked.has(id);box.onchange=()=>{if(box.checked)checked.add(id);else checked.delete(id);score()};label.append(box,s);$('#checklist').append(label)}}
function score(){$('progress').max=total;$('progress').value=checked.size;$('#score').textContent=checked.size+' of '+total+' checked';save('done46',[...checked]);$('#reset').disabled=!checked.size}
$('#reset').onclick=()=>{checked.clear();document.querySelectorAll('#checklist input').forEach(b=>b.checked=false);score()};score()
