'use strict';
const $ = id => document.getElementById(id);
const tabs = Array.from(document.querySelectorAll('[role=tab]'));
let selected, showReturn;
function select(tab, fromSearch=false) {
  selected = tab;
  showFocus(false);
  showReturn = fromSearch;
  $('finder').hidden = true;
  $('search').querySelector('span').textContent = fromSearch ? 'Back to results' : 'Search';
  document.querySelector('.screens').scrollTop = 0;
  for (const button of tabs) {
    const active = tab === button;
    button.setAttribute('aria-selected', active);
    button.tabIndex = active ? 0 : -1;
    $(button.getAttribute('aria-controls')).hidden = !active;
  }
}
tabs.forEach((tab, i) => {
  tab.onclick = () => select(tab);
  tab.onkeydown = e => {
    const dest = {ArrowLeft:(i+tabs.length-1)%tabs.length, ArrowRight:(i+1)%tabs.length, Home:0, End:tabs.length-1}[e.key];
    if (dest === undefined) return;
    e.preventDefault();
    tabs[dest].focus();
    select(tabs[dest]);
  };
});
document.querySelectorAll('a[href="#preview"]').forEach(link=>{
  link.onclick=()=>select($('tab-home'));
});
function theme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  $('theme').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  $('theme').querySelector('use').setAttribute('href',dark?'#sun':'#moon');
}
theme(matchMedia('(prefers-color-scheme: dark)').matches);
$('theme').onclick=()=>theme(!document.documentElement.classList.contains('dark'));

function button(parent, label, handler) {
  const b = document.createElement('button');
  b.textContent = label;
  b.onclick = handler;
  parent.append(b);
  return b;
}
let pages;
let notes, tasks, entries, current, day;
function openPage(i) {
  current = i;
  $('noteTitle').textContent = pages[i];
  document.querySelector('.harbor').hidden = i >= 3;
  $('body').value = notes[i];
  $('body').scrollTop = 0;
  $('related').textContent = 'Linked note · '+pages[(i+1)%pages.length];
  Array.from($('pages').children).forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
  const list=$('pages'), active=list.children[i];
  list.scrollLeft += active.getBoundingClientRect().left - list.getBoundingClientRect().left
    - (list.clientWidth-active.offsetWidth)/2;
}
function addPage(name,body) {
  const i = pages.length;
  pages.push(name);
  notes.push(body);
  button($('pages'),name,()=>openPage(i));
}
$('related').onclick=()=>openPage((current+1)%pages.length);
$('body').oninput=e=>notes[current]=e.target.value;
$('draft').oninput=()=>{ $('capture').querySelector('button').disabled=!$('draft').value.trim() };
$('capture').onsubmit=e=>{
  e.preventDefault();
  const text=$('draft').value.trim();
  if(!text) return;
  const [name,...body]=text.split('\n');
  addPage(name.trim(),body.join('\n'));
  $('draft').value='';
  $('draft').oninput();
  select($('tab-notes'));
  openPage(notes.length-1);
  $('body').focus({preventScroll:true});
};

function findNotes() {
  const query=$('query').value.trim();
  const results=$('results');
  results.replaceChildren();
  if(!query) {
    $('count').textContent='Try “ferry” or “lighthouse”.';
    return;
  }
  const pattern=new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'iu');
  notes.forEach((body,i)=>{
    const match=pattern.exec(body);
    if(!match && !pattern.test(pages[i])) return;
    const result=button(results,pages[i],()=>{
      select($('tab-notes'),true);
      openPage(i);
      const editor=$('body');
      if(match) {
        // Measure wrapped lines before the match without changing the editable text.
        const measure=editor.cloneNode();
        measure.removeAttribute('id');
        measure.setAttribute('aria-hidden','true');
        measure.style.cssText='position:absolute;visibility:hidden;height:0;overflow:hidden';
        measure.style.width=editor.clientWidth+'px';
        measure.value=body.slice(0,match.index+1);
        editor.after(measure);
        const offset=measure.scrollHeight-editor.clientHeight/2;
        measure.remove();
        editor.focus({preventScroll:true});
        editor.scrollTop=offset;
        editor.setSelectionRange(match.index,match.index+match[0].length);
      } else {
        $('pages').children[i].focus({preventScroll:true});
      }
    });
    const snippet=document.createElement('span');
    const start=match ? Math.max(0,match.index-26) : 0;
    snippet.textContent=(start?'…':'')+body.slice(start,start+76)+(body.length>start+76?'…':'');
    result.append(snippet);
  });
  const count=results.childElementCount;
  $('count').textContent=count ? count+' matching note'+(count===1?'':'s') : 'No matching notes.';
}
$('query').oninput=findNotes;
$('search').onclick=()=>{
  if(!$('finder').hidden) {
    select(selected,showReturn);
    return;
  }
  document.querySelector('.screens').scrollTop=0;
  $(selected.getAttribute('aria-controls')).hidden=true;
  $('finder').hidden=false;
  $('search').querySelector('span').textContent='Close';
  findNotes();
  $('query').focus({preventScroll:true});
};
$('finder').onkeydown=e=>{
  if(e.key==='Escape') {
    select(selected,showReturn);
    $('search').focus();
  }
};

const monday = new Date();
monday.setDate(monday.getDate() - (monday.getDay()+6)%7);
const dates = Array.from({length:7},(_,i)=>
  new Date(monday.getFullYear(),monday.getMonth(),monday.getDate()+i));
function openDay(i) {
  day = i;
  $('date').textContent=dates[i].toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
  $('entry').value=entries[i];
  Array.from($('week').children).forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
}
dates.forEach((d,i)=>{
  const b = button($('week'),d.toLocaleDateString('en-US',{weekday:'short'}),()=>openDay(i));
  const num = document.createElement('b');
  num.textContent=d.getDate();
  b.append(num);
});
$('entry').oninput=e=>entries[day]=e.target.value;

function target() {
  const next = tasks.find(t=>!t.done);
  $('target').textContent=mode ? 'Take a break from the screen.' : next ? 'Up next · '+next.name : 'All tasks complete.';
}
function taskRow(parent,item) {
  const label=document.createElement('label');
  const box=document.createElement('input');
  const title=document.createElement('span');
  box.type='checkbox';
  box.checked=item.done;
  title.textContent=item.name;
  box.onchange=()=>{
    item.done=box.checked;
    item.checkbox.checked=item.done;
    renderGroups();
    target();
  };
  label.append(box,title);
  parent.append(label);
  return box;
}
function renderGroups() {
  const groups=$('groups');
  groups.replaceChildren();
  for(const group of ['Overdue','Due today','Starred']) {
    const items=tasks.filter(t=>!t.done && (t.due || (t.starred && 'Starred'))===group);
    if(!items.length) continue;
    const heading=document.createElement('h4');
    heading.textContent=group;
    groups.append(heading);
    items.forEach(t=>taskRow(groups,t));
  }
  if(!groups.childElementCount) groups.textContent='No overdue, due today or starred tasks.';
}
function task(name,done=false,due='',starred=false) {
  const item={name,done,due,starred};
  item.checkbox=taskRow($('todo'),item);
  tasks.push(item);
  renderGroups();
  target();
}
document.querySelector('#tasks form').onsubmit=e=>{
  e.preventDefault();
  const input=e.target.querySelector('input');
  if(input.value.trim()) task(input.value.trim());
  input.value='';
  input.focus();
};

const habits=['Take a photo','Walk for 15 min','Write a few lines'];
function resetHabits() {
  const rows=$('habitRows');
  rows.replaceChildren();
  for(const name of habits) {
    const row=document.createElement('div');
    const title=document.createElement('span');
    title.textContent=name;
    row.append(title);
    const done=button(row,'Done',()=>checkIn('Done'));
    const skip=button(row,'Skip',()=>checkIn('Skipped'));
    const status=document.createElement('span');
    row.append(status);
    const undo=button(row,'Undo',()=>checkIn(''));
    status.hidden=undo.hidden=true;
    skip.className=status.className='secondary';
    done.setAttribute('aria-label','Mark '+name+' done');
    skip.setAttribute('aria-label','Skip '+name);
    function checkIn(state) {
      done.hidden=skip.hidden=!!state;
      status.hidden=undo.hidden=!state;
      status.textContent=state;
      row.dataset.state=state;
      undo.setAttribute('aria-label','Undo '+state+' for '+name);
      updateHabits();
      (state?undo:done).focus({preventScroll:true});
    }
    rows.append(row);
  }
  updateHabits();
}
function updateHabits() {
  const rows=$('habitRows');
  const done=rows.querySelectorAll('[data-state="Done"]').length;
  const skipped=rows.querySelectorAll('[data-state="Skipped"]').length;
  const progress=done+' of '+habits.length+' done'+(skipped?' · '+skipped+' skipped':'');
  $('progress').textContent=progress;
  $('habitSummary').querySelector('span').textContent=progress;
}
$('habitSummary').onclick=()=>{
  $('habitSheet').append($('habitRows'));
  $('habitSheet').showModal();
};
$('closeHabits').onclick=()=>$('habitSheet').close();
$('habitSheet').onclose=()=>{
  if(!$('habitSheet').open)$('habits').append($('habitRows'));
};

function showFocus(open) {
  $('focus').hidden=!open;
  $('today').hidden=open;
  $('capture').hidden=open;
  document.querySelector('.screens').scrollTop=0;
}
$('openFocus').onclick=()=>{showFocus(true);$('backHome').focus({preventScroll:true})};
$('backHome').onclick=()=>{showFocus(false);$('openFocus').focus({preventScroll:true})};
$('compact').onclick=()=>$('compact').setAttribute('aria-pressed', $('today').classList.toggle('compact'));
$('play').onclick=()=>$('start').click();

const modes=Array.from($('modes').children);
const durations=[1500,300,900];
let mode, left, deadline;
function paint() {
  const seconds=Math.ceil(left/1000);
  $('clock').textContent=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
  const label=deadline?'Pause':left===0?'Restart':left<durations[mode]*1000?'Resume':'Start';
  $('phase').textContent=modes[mode].textContent;
  $('digits').textContent=$('clock').textContent;
  $('play').setAttribute('aria-label',label+' timer');
  $('play').querySelector('path').setAttribute('d',deadline?'M6 4h4v16H6zM14 4h4v16h-4z':'M7 4v16l12-8z');
  $('start').textContent=label+' '+(mode?'break':'focus');
  $('start').setAttribute('aria-label', $('start').textContent+' timer');
  $('start').classList.toggle('running',!!deadline);
  const progress=1-left/(1000*durations[mode]);
  document.querySelector('.elapsed').setAttribute('stroke-dasharray', (100*progress)+' 100');
}
function phase(i) {
  mode=i;
  left=durations[i]*1000;
  deadline=0;
  syncTimer();
  modes.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  target();
  paint();
}
modes.forEach((b,i)=>b.onclick=()=>{if(mode!==i)phase(i)});
function tick() {
  if(!deadline) return;
  const previous=Math.ceil(left/1000);
  left=Math.max(0,deadline-Date.now());
  if(!left){deadline=0;syncTimer()}
  if(previous!==Math.ceil(left/1000))paint();
}
$('start').onclick=()=>{
  if(deadline){tick();deadline=0}
  else {if(!left)left=durations[mode]*1000; deadline=Date.now()+left}
  syncTimer();
  paint();
};
$('resetFocus').onclick=$('again').onclick=()=>phase(mode);
let ticker;
function syncTimer(){
  clearInterval(ticker);
  if (deadline && !document.hidden) ticker=setInterval(tick, 250);
}
document.addEventListener('visibilitychange',()=>{tick();syncTimer()});
function reset() {
  document.querySelector('.screens').scrollTop = 0;
  select($('tab-notes'));
  $('query').value='';
  $('results').replaceChildren();
  $('today').classList.remove('compact');
  $('compact').setAttribute('aria-pressed','false');
  resetHabits();
  $('capture').reset();
  $('draft').oninput();
  $('pages').replaceChildren();
  pages=[];
  notes=[];
  const samples=[
    'After sunset, the harbor turns the same blue as the sky.\n\nTry one frame with the ferry lights in the distance.',
    'The wooden jetty faces west. There’s a clear view of the lighthouse from the last bench.\n\nBring the small tripod and a warm jacket.',
    'Print the harbor series on matte paper.\n\nStart with a small proof of the ferry and compare it in daylight.'
  ];
  ['Blue hour','Field notes','Print list'].forEach((name,i)=>addPage(name,samples[i]));
  entries=['The ferry came in just as I packed up. Tomorrow I’ll stay five minutes longer.','The best frame was the last one. A single light reflected in the harbor.','','','','',''];
  tasks=[];
  $('todo').replaceChildren();
  document.querySelector('#tasks form').reset();
  openPage(0);
  openDay(1);
  phase(0);
  task('Check the ferry schedule',true);
  task('Pack the camera bag',false,'Overdue');
  task('Walk to the west jetty',false,'Due today',true);
  task('Choose three frames to print',false,'',true);
}
$('reset').onclick=reset;
reset();
if(location.hash==='#preview') select($('tab-home'));
