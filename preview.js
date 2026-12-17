'use strict';
const $ = id => document.getElementById(id);
const tabs = Array.from(document.querySelectorAll('[role=tab]'));
function select(tab) {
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
    const dest = {ArrowLeft:(i+3)%4, ArrowRight:(i+1)%4, Home:0, End:3}[e.key];
    if (dest === undefined) return;
    e.preventDefault();
    tabs[dest].focus();
    select(tabs[dest]);
  };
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
const pages = ['Blue hour', 'Field notes', 'Print list'];
let notes, tasks, entries, current, day;
function openPage(i) {
  current = i;
  $('noteTitle').textContent = pages[i];
  $('body').value = notes[i];
  $('body').scrollTop = 0;
  $('related').textContent = 'Linked note · '+pages[(i+1)%3];
  Array.from($('pages').children).forEach((el,j)=>el.setAttribute('aria-pressed',j===i));
}
pages.forEach((name,i)=>button($('pages'),name,()=>openPage(i)));
$('related').onclick=()=>openPage((current+1)%3);
$('body').oninput=e=>notes[current]=e.target.value;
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
function task(name,done=false) {
  const item = {name,done};
  tasks.push(item);
  const label=document.createElement('label');
  const box=document.createElement('input');
  const title=document.createElement('span');
  box.type='checkbox';
  box.checked=done;
  title.textContent=name;
  box.onchange=()=>{item.done=box.checked; target()};
  label.append(box,title);
  $('todo').append(label);
  target();
}
document.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const input=e.target.querySelector('input');
  if(input.value.trim()) task(input.value.trim());
  input.value='';
  input.focus();
};

const svg='http://www.w3.org/2000/svg';
for(let n=0;n<60;n++){
  const tick=document.createElementNS(svg,'use');
  tick.setAttribute('href','#ticks');
  tick.setAttribute('transform','rotate('+n*6+' 300 220)');
  tick.setAttribute('opacity',n%5 ? '.3':'1');
  $('scale').append(tick);
}
const modes=Array.from($('modes').children);
const durations=[1500,300,900];
let mode, left, deadline;
function paint() {
  const seconds=Math.ceil(left/1000);
  $('clock').textContent=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
  const label=deadline?'Pause':left===0?'Restart':left<durations[mode]*1000?'Resume':'Start';
  $('start').textContent=label+' '+(mode?'break':'focus');
  $('start').setAttribute('aria-label', $('start').textContent+' timer');
  $('start').classList.toggle('running',!!deadline);
  const progress=1-left/(1000*durations[mode]);
  document.querySelector('.elapsed').setAttribute('stroke-dasharray', (100*progress)+' 100');
  const a=-.57+2*Math.PI*progress;
  const bead=document.querySelector('.bead');
  const behind = Math.sin(a)<0 && Math.hypot(308*Math.cos(a),70*Math.sin(a))<179;
  bead.style.visibility=behind?'hidden':'visible';
  bead.setAttribute('cx',300+308*Math.cos(a));
  bead.setAttribute('cy',220+70*Math.sin(a));
  bead.setAttribute('transform','rotate(-26 300 220)');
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
  left=Math.max(0,deadline-Date.now());
  if(!left){deadline=0;syncTimer()}
  paint();
}
$('start').onclick=()=>{
  if(deadline){tick();deadline=0}
  else {if(!left)left=durations[mode]*1000; deadline=Date.now()+left}
  syncTimer();
  paint();
};
$('again').onclick=()=>phase(mode);
let ticker;
function syncTimer(){
  clearInterval(ticker);
  if (deadline && !document.hidden) ticker=setInterval(tick, 250);
}
document.addEventListener('visibilitychange',()=>{tick();syncTimer()});
function reset() {
  document.querySelector('.screens').scrollTop = 0;
  notes=[
    'Walk down to the harbor just after sunset. There’s a moment when the sky and the water turn the same shade of blue.\n\nTry one frame with the ferry lights in the distance.',
    'The wooden jetty faces west. There’s a clear view of the lighthouse from the last bench.\n\nBring the small tripod and a warm jacket.',
    'Print the harbor series on matte paper.\n\nStart with a small proof of the ferry and compare it in daylight.'
  ];
  entries=['The ferry came in just as I packed up. Tomorrow I’ll stay five minutes longer.','The best frame was the last one. A single light reflected in the harbor.','','','','',''];
  tasks=[];
  $('todo').replaceChildren();
  document.querySelector('form').reset();
  openPage(0);
  openDay(1);
  phase(0);
  task('Check the ferry schedule',true);
  task('Pack the camera bag');
  task('Walk to the west jetty');
  task('Choose three frames to print');
}
$('reset').onclick=reset;
reset();
