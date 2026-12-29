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
function syncTheme() {
  let dark=matchMedia('(prefers-color-scheme: dark)').matches;
  try { dark=JSON.parse(localStorage.getItem('ceres-dark')) ?? dark; } catch {}
  theme(dark);
}
syncTheme();
window.addEventListener('pageshow',syncTheme);
$('theme').onclick=()=>{
  const dark=!document.documentElement.classList.contains('dark');
  theme(dark);
  try { localStorage.setItem('ceres-dark',JSON.stringify(dark)); } catch {}
};

function button(parent, label, handler) {
  const b = document.createElement('button');
  b.textContent = label;
  b.onclick = handler;
  parent.append(b);
  return b;
}
let pages;
const lastEdits = new Map();
let notes, tasks, entries, current, day;
const recentPages=[];
function openPage(i) {
  const at=recentPages.indexOf(i);
  if(at!==-1) recentPages.splice(at,1);
  recentPages.unshift(i);
  recentPages.length=Math.min(5,recentPages.length);
  const recent=$('homeNotes').querySelector('div');
  recent.replaceChildren();
  for(const id of recentPages) {
    button(recent,pages[id],()=>{ select($('tab-notes')); openPage(id) });
  }
  current = i;
  $('noteTitle').textContent = pages[i];
  document.querySelector('.harbor').hidden = i >= 3;
  $('body').value = notes[i];
  $('body').setSelectionRange(0,0);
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
$('body').oninput=e=>{
  notes[current]=e.target.value;
  lastEdits.set(current,e.target.selectionEnd);
};

// Measure wrapped lines without changing the editable text or its undo stack.
function reveal(start,end=start) {
  const editor=$('body');
  const measure=editor.cloneNode();
  measure.removeAttribute('id');
  measure.setAttribute('aria-hidden','true');
  measure.style.cssText='position:absolute;visibility:hidden;height:0;overflow:hidden';
  measure.style.width=editor.clientWidth+'px';
  measure.value=editor.value.slice(0,start);
  editor.after(measure);
  const offset=measure.scrollHeight-editor.clientHeight/2;
  measure.remove();
  editor.focus({preventScroll:true});
  editor.setSelectionRange(start,end);
  editor.scrollTop=offset;
}
function jumpTo(offset) {
  $('outlineSheet').close();
  reveal(offset);
}
function openOutline() {
  const filter=$('filterHeadings');
  const list=$('headings');
  const headings=Array.from(notes[current].matchAll(/^(#{1,6})[ \t]+(.+)$/gm),
    m=>({offset:m.index,level:m[1].length,title:m[2].trim()})).filter(h=>h.title);
  const active=headings.findLast(h=>h.offset<=$('body').selectionStart);
  function render() {
    const query=filter.value.trim().toLowerCase();
    list.replaceChildren();
    for(const heading of headings) {
      if(!heading.title.toLowerCase().includes(query))continue;
      const row=button(list,heading.title,()=>jumpTo(heading.offset));
      const level=document.createElement('span');
      level.textContent='H'+heading.level;
      row.prepend(level);
      row.style.paddingInlineStart=(8+(heading.level-1)*12)+'px';
      if(heading===active)row.setAttribute('aria-current','location');
    }
    const count=list.childElementCount;
    $('headingStatus').textContent=!headings.length?'Start a line with # and a space to add a heading.':
      count===0?'No matching headings.':count+(count===1?' heading':' headings');
  }
  filter.value='';
  filter.hidden=!headings.length;
  filter.oninput=render;
  filter.onkeydown=e=>{
    if(e.key==='Enter' && !e.isComposing)list.firstElementChild?.click();
  };
  $('lastEdit').hidden=!lastEdits.has(current);
  render();
  $('outlineSheet').showModal();
  if(!filter.hidden && matchMedia('(pointer:fine)').matches)filter.focus();
}
$('outline').onclick=openOutline;
$('noteTop').onclick=()=>jumpTo(0);
$('lastEdit').onclick=()=>jumpTo(lastEdits.get(current));
$('tryOutline').onclick=e=>{
  e.preventDefault();
  select($('tab-notes'));
  openPage(0);
  $('preview').scrollIntoView({block:'center',behavior:'instant'});
  $('outline').focus({preventScroll:true});
  openOutline();
};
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
      if(match) {
        reveal(match.index,match.index+match[0].length);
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

const today = new Date();
const monday = new Date(today);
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
const currentDay=(today.getDay()+6)%7;
let homeIndex=currentDay;
function renderHomeDate() {
  $('homeDate').textContent=today.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});
  $('backToday').hidden=homeIndex===currentDay;
  Array.from($('homeWeek').children).forEach((el,i)=>el.setAttribute('aria-pressed',i===homeIndex));
}
$('taskToggle').onclick=()=>{
  $('agenda').hidden=!$('agenda').hidden;
  $('taskToggle').setAttribute('aria-expanded',!$('agenda').hidden);
};
$('backToday').onclick=()=>{
  homeIndex=currentDay;
  renderHomeDate();
  renderGroups();
  $('homeWeek').children[currentDay].focus();
};
let pendingTaskDay=null;
$('newTask').onclick=()=>{
  pendingTaskDay=homeIndex;
  select($('tab-tasks'));
  document.querySelector('#tasks form input').focus();
};
dates.forEach((date,i)=>{
  const b=button($('homeWeek'),date.toLocaleDateString('en-US',{weekday:'short'}),()=>{
    homeIndex=i;
    renderHomeDate();
    renderGroups();
  });
  const n=document.createElement('b');
  n.textContent=date.getDate();
  b.append(n);
  if(i===currentDay)b.setAttribute('aria-current','date');
});
$('entry').oninput=e=>{entries[day]=e.target.value;renderHomeDate()};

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
    const index=Array.from($('groups').querySelectorAll('input')).indexOf(box);
    renderGroups();
    if(index>=0) {
      const remaining=$('groups').querySelectorAll('input');
      (remaining[index] || remaining[index-1] || $('taskToggle')).focus();
    }
    target();
  };
  label.append(box,title);
  parent.append(label);
  return box;
}
function renderGroups() {
  renderWidgetCounts();
  const groups=$('groups');
  groups.replaceChildren();
  const active=tasks.filter(t=>!t.done && (t.due || t.starred));
  const countFor=i=>tasks.filter(t=>!t.done && t.index===i).length;
  $('taskCount').textContent=homeIndex===currentDay?active.length:countFor(homeIndex);
  Array.from($('homeWeek').children).forEach((el,i)=>{
    const count=countFor(i);
    el.classList.toggle('hasTask',count>0);
    el.setAttribute('aria-label',dates[i].toDateString()+(count?', tasks due':''));
  });
  if(homeIndex!==currentDay){
    const due=tasks.filter(t=>!t.done && t.index===homeIndex);
    groups.textContent=due.length?'Due this day':'Nothing due';
    due.forEach(t=>taskRow(groups,t));
    return;
  }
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
function task(name,done=false,due='',starred=false,index=due==='Due today'?currentDay:due==='Overdue'?currentDay-1:null) {
  const item={name,done,due,starred,index};
  item.checkbox=taskRow($('todo'),item);
  tasks.push(item);
}
document.querySelector('#tasks form').onsubmit=e=>{
  e.preventDefault();
  const input=e.target.querySelector('input');
  if(input.value.trim()) {
    const index=pendingTaskDay ?? currentDay;
    task(input.value.trim(),false,index===currentDay?'Due today':index<currentDay?'Overdue':'',false,index);
    pendingTaskDay=null;
    renderGroups();
    target();
  }
  input.value='';
  input.focus();
};

const habits=['Take a photo','Walk for 15 min','Write a few lines'];
// All preview data lives in this tab. Use local dates so month boundaries
// match the Journal, including weeks that cross a daylight-saving change.
const key = date => date.toDateString();
const todayKey = key(today);
let monthOffset, focusSessions;
const checkIns = new Map();
function marks(date) {
  return checkIns.get(key(date)) || [];
}
function resetTools() {
  focusSessions=0;
  checkIns.clear();
  for(let i=1;i<=62;i++) {
    const date=new Date(today.getFullYear(),today.getMonth(),today.getDate()-i);
    checkIns.set(key(date),habits.map((_,j)=>{
      const sample=(i*3+j)%8;
      return sample===0?'Skipped':sample<6?'Done':'';
    }));
  }
  checkIns.set(todayKey,habits.map(()=>''));
  $('habitChoice').replaceChildren();
  $('reminderList').replaceChildren();
  habits.forEach((name,i)=>{
    $('habitChoice').add(new Option(name,i));
    const line=document.createElement('div');
    const label=document.createElement('label');
    const toggle=document.createElement('input');
    toggle.type='checkbox';
    const time=document.createElement('input');
    time.type='time';
    time.value=['17:30','08:00','20:30'][i];
    time.setAttribute('aria-label','Reminder time for '+name);
    time.disabled=true;
    toggle.onchange=()=>{time.disabled=!toggle.checked};
    time.onchange=()=>{if(!time.value){toggle.checked=false;time.disabled=true;time.value='09:00'}};
    label.append(toggle,name);
    line.append(label,time);
    $('reminderList').append(line);
  });
}
$('reminders').onclick=()=>$('reminderSheet').showModal();

function countMarks(states,state) {
  return states.filter(s=>s===state).length;
}
function renderMonth() {
  const first=new Date(today.getFullYear(),today.getMonth()+monthOffset,1);
  const year=first.getFullYear(), month=first.getMonth();
  const length=new Date(year,month+1,0).getDate();
  const grid=$('calendarDays');
  const states=[];
  const choice=$('habitChoice').selectedIndex;
  $('monthLabel').textContent=first.toLocaleDateString('en-US',{month:'long',year:'numeric'});
  $('previousMonth').disabled=monthOffset===-1;
  $('nextMonth').disabled=monthOffset===0;
  const cells=document.createDocumentFragment();
  for(const name of ['Mo','Tu','We','Th','Fr','Sa','Su']){
    const heading=document.createElement('b');
    heading.textContent=name;
    cells.append(heading);
  }
  for(let n=1;n<=length;n++) {
    const date=new Date(year,month,n);
    const state=marks(date)[choice];
    const cell=document.createElement('span');
    cell.textContent=n;
    if(n===1)cell.style.gridColumnStart=1+(first.getDay()+6)%7;
    if(date>today)cell.className='future';
    if(key(date)===todayKey)cell.setAttribute('aria-current','date');
    if(state) {
      cell.dataset.mark=state;
      const text=document.createElement('span');
      text.className='sr-only';
      text.textContent=' '+state;
      cell.append(text);
      states.push(state);
    }
    cells.append(cell);
  }
  grid.replaceChildren(cells);
  $('doneDays').textContent=countMarks(states,'Done')+' done';
  $('skippedDays').textContent=countMarks(states,'Skipped')+' skipped';
}
$('history').onclick=()=>{
  monthOffset=dates[day]<new Date(today.getFullYear(),today.getMonth(),1)?-1:0;
  renderMonth();
  $('monthSheet').showModal();
};
function changeMonth(offset) {
  const navigationFocused=document.activeElement===$('previousMonth') || document.activeElement===$('nextMonth');
  monthOffset=offset;
  renderMonth();
  if(navigationFocused) $(offset===0?'previousMonth':'nextMonth').focus({preventScroll:true});
}
$('previousMonth').onclick=()=>changeMonth(-1);
$('nextMonth').onclick=()=>changeMonth(0);
$('habitChoice').onchange=renderMonth;

const shortDate = new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'});
function renderFocusTotal() {
  $('weekFocus').textContent=focusSessions+' session'+(focusSessions===1?'':'s')+' · '+focusSessions*25+' min';
}
function openReview() {
  const states=dates.flatMap(marks);
  $('weekDates').textContent=shortDate.format(dates[0])+' – '+shortDate.format(dates[6]);
  $('weekHabits').textContent=countMarks(states,'Done')+' done · '+countMarks(states,'Skipped')+' skipped';
  $('weekTasks').textContent=tasks.filter(t=>t.done).length+' completed';
  renderFocusTotal();
  const written=entries.filter(text=>text.trim()).length;
  $('weekEntries').textContent=written+(written===1?' entry':' entries');
  const excerpts=$('weekExcerpts');
  excerpts.replaceChildren();
  entries.forEach((entry,i)=>{
    if(!entry.trim())return;
    const excerpt=button(excerpts,'',()=>{
      $('weekSheet').close();
      openDay(i);
      $('entry').focus();
    });
    const date=document.createElement('strong');
    date.textContent=shortDate.format(dates[i]);
    const sample=document.createElement('span');
    sample.textContent=entry;
    excerpt.append(date,sample);
  });
  $('weekSheet').showModal();
}
$('review').onclick=openReview;
$('tryReview').onclick=e=>{
  e.preventDefault();
  select($('tab-journal'));
  $('preview').scrollIntoView({block:'center',behavior:'instant'});
  $('review').focus({preventScroll:true});
  openReview();
};

function resetHabits() {
  const rows=$('habitRows');
  rows.replaceChildren();
  for(const [i,name] of habits.entries()) {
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
      checkIns.get(todayKey)[i]=state;
      undo.setAttribute('aria-label','Undo '+state+' for '+name);
      updateHabits();
      (state?undo:done).focus({preventScroll:true});
    }
    const state=marks(today)[i];
    done.hidden=skip.hidden=!!state;
    status.hidden=undo.hidden=!state;
    status.textContent=state||'';
    row.dataset.state=state||'';
    if(state) undo.setAttribute('aria-label','Undo '+state+' for '+name);
    rows.append(row);
  }
  updateHabits();
}
function updateHabits() {
  renderWidgetCounts();
  const done=countMarks(marks(today),'Done');
  const skipped=countMarks(marks(today),'Skipped');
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

let homeScroll=0;
function showFocus(open) {
  if(open)homeScroll=document.querySelector('.screens').scrollTop;
  $('focus').hidden=!open;
  $('today').hidden=open;
  $('capture').hidden=open;
  document.querySelector('.screens').scrollTop=open?0:homeScroll;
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
  renderWidgetTimer();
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
  if(!left){
    if(mode===0) {
      focusSessions++;
      if($('weekSheet').open) renderFocusTotal();
    }
    deadline=0;
  }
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
  clearTimeout(ticker);
  if (deadline && !document.hidden) {
    // Wake once per displayed second and resync to the deadline after a delay.
    ticker=setTimeout(()=>{tick();syncTimer()},left%1000 || 1000);
  }
}
document.addEventListener('visibilitychange',()=>{tick();syncTimer()});
// Only the displayed times are simulated. The demo never requests file access.
const workspaceButtons = [...$('workspaces').querySelectorAll('button')];
const backupTimes = new Map();
let workspace;
function renderBackup(pending, message) {
  for(const button of workspaceButtons) {
    button.setAttribute('aria-pressed', button === workspace);
    button.disabled = pending;
  }
  $('backupTime').textContent = backupTimes.get(workspace) || 'No backup yet';
  $('beginBackup').hidden = pending;
  $('writeActions').hidden = !pending;
  $('backupMessage').textContent = message;
}
for(const button of workspaceButtons) {
  button.onclick = () => {
    workspace = button;
    renderBackup(false, 'Each workspace has its own backup time.');
  };
}
$('tryBackup').onclick = $('faqBackup').onclick = () => {
  renderBackup(false, 'Try saving a backup or canceling it.');
  $('backupSheet').showModal();
};
$('beginBackup').onclick = () => {
  renderBackup(true, 'Simulate saving a backup of ' + workspace.textContent + '.');
  $('saveBackup').focus();
};
function finishBackup(saved) {
  if(saved) {
    const time = new Date().toLocaleTimeString('en-GB');
    backupTimes.set(workspace, 'Today at ' + time);
  }
  renderBackup(false, saved ? 'Demo complete. Try the other workspace.' : 'Canceled. The backup time stayed the same.');
  $('beginBackup').focus();
}
$('cancelBackup').onclick = () => finishBackup(false);
$('saveBackup').onclick = () => finishBackup(true);
$('backupSheet').oncancel = e => {
  if(!$('writeActions').hidden) {
    e.preventDefault();
    finishBackup(false);
  }
};

// Only aggregate counts and timer state belong on the home screen.
function renderWidgetCounts() {
  if(!$('widgetDetails').checked) {
    $('dueStatus').textContent='';
    return;
  }
  const due=tasks.filter(t=>!t.done && t.due).length;
  const pending=countMarks(marks(today),'');
  $('dueStatus').textContent=due+(due===1?' task':' tasks')+' · '+pending+(pending===1?' habit':' habits');
}
function renderWidgetTimer() {
  const status=deadline?'Running':left===0?'Finished':left<durations[mode]*1000?'Paused':'Ready';
  const text=$('widgetDetails').checked?status:'';
  if($('timerStatus').textContent!==text)$('timerStatus').textContent=text;
}
$('widgetDetails').onchange=()=>{
  renderWidgetCounts();
  renderWidgetTimer();
};
function launchWidget(destination) {
  select($('tab-home'));
  $('preview').scrollIntoView({block:'center',behavior:'instant'});
  if(destination==='focus') {
    $('openFocus').click();
  } else if(destination==='capture') {
    const screens=document.querySelector('.screens');
    screens.scrollTop=screens.scrollHeight;
    $('draft').focus({preventScroll:true});
  } else {
    homeIndex=currentDay;
    renderHomeDate();
    resetHabits();
    renderGroups();
    $('agenda').hidden=false;
    $('taskToggle').setAttribute('aria-expanded','true');
    $('taskToggle').focus({preventScroll:true});
  }
}
$('widgetCapture').onclick=()=>launchWidget('capture');
$('widgetToday').onclick=()=>launchWidget('today');
$('widgetFocus').onclick=()=>launchWidget('focus');

function reset() {
  pendingTaskDay=null;
  recentPages.length=0;
  homeIndex=currentDay;
  $('agenda').hidden=false;
  $('taskToggle').setAttribute('aria-expanded','true');
  $('widgetDetails').checked=false;
  workspace = workspaceButtons[0];
  backupTimes.clear();
  backupTimes.set(workspace, 'Yesterday at 18:30:00');
  document.querySelector('.screens').scrollTop = 0;
  select($('tab-home'));
  $('query').value='';
  $('results').replaceChildren();
  $('today').classList.remove('compact');
  $('compact').setAttribute('aria-pressed','false');
  resetTools();
  resetHabits();
  $('capture').reset();
  $('draft').oninput();
  $('pages').replaceChildren();
  lastEdits.clear();
  pages=[];
  notes=[];
  const samples=[
    'After sunset, the harbor turns the same blue as the sky.\n\n# Before dusk\nCatch the sun on the roofs.\n\n## West jetty\nFrame the ferry between the last two posts. Wait for the lights to come on.\n\n## Lighthouse\nTry a longer exposure when the beam sweeps across the water.\n\n# On the walk home\nLook for reflections in the shop windows. Leave room for the last bus in the frame.',
    'The wooden jetty faces west. There’s a clear view of the lighthouse from the last bench.\n\n# What to pack\nBring the small tripod and a warm jacket.',
    'Print the harbor series on matte paper.\n\n# Proofs\nStart with a small proof of the ferry and compare it in daylight.'
  ];
  ['Blue hour','Field notes','Print list'].forEach((name,i)=>addPage(name,samples[i]));
  entries=['The ferry came in just as I packed up. Tomorrow I’ll stay five minutes longer.','The best frame was the last one. A single light reflected in the harbor.','','','','',''];
  tasks=[];
  $('todo').replaceChildren();
  document.querySelector('#tasks form').reset();
  openPage(0);
  openDay(currentDay);
  renderHomeDate();
  phase(0);
  task('Check the ferry schedule',true);
  task('Pack the camera bag',false,'Overdue');
  task('Walk to the west jetty',false,'Due today',true);
  task('Choose three frames to print',false,'',true);
  renderGroups();
  target();
}
$('reset').onclick=reset;
reset();
