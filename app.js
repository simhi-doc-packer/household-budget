'use strict';
const $=id=>document.getElementById(id);
const iconPaths={menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',left:'<path d="m14 6-6 6 6 6"/>',right:'<path d="m10 6 6 6-6 6"/>',chart:'<path d="M4 3v17h16M8 16v-4m5 4V8m5 8V5"/>',pulse:'<path d="M3 12h4l3-6 4 12 3-6h4"/>',wallet:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3.5 7 17 4v2m4 5h-5a1.5 1.5 0 0 0 0 3h5"/>',brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M4 12h16m-8 0v2"/>',home:'<path d="m3 10 9-7 9 7M5 9v11h14V9M10 20v-6h4v6"/>',building:'<path d="M5 21V4h12v17M3 21h18M8 8h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1"/>',tax:'<path d="M8 21h8M12 4v17M4 8h16M6 8l-3 7h6L6 8Zm12 0-3 7h6l-3-7Z"/>',bolt:'<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8z"/>',drop:'<path d="M12 3c3 4 6 7 6 11a6 6 0 1 1-12 0c0-4 3-7 6-11Z"/>',wifi:'<path d="M3 8a15 15 0 0 1 18 0M6 12a10 10 0 0 1 12 0m-9 4a5 5 0 0 1 6 0m-3 3h.01"/>',car:'<path d="m5 10 2-5h10l2 5M5 10h14l2 2v5H3v-5l2-2Zm1 7v3m12-3v3M6 14h2m8 0h2"/>',basket:'<path d="M3 10h18l-2 9H5l-2-9Zm4 0 3-6m7 6-3-6m-3 9v3m3-3v3"/>',gas:'<path d="M13 2c2 5 6 8 6 13a7 7 0 0 1-14 0c0-3 2-5 4-7 0 3 1 4 2 4 2-4 2-6 2-10Z"/>',heart:'<path d="M12 20 4 12a4.8 4.8 0 0 1 8-5.2A4.8 4.8 0 0 1 20 12Z"/>',study:'<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c4 3 8 3 12 0v-5m4-2v7"/>',shield:'<path d="m12 3 7 3v6c0 4-3 6-7 9-4-3-7-5-7-9V6l7-3Zm-3 9 2 2 4-4"/>',dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',shirt:'<path d="m8 4-5 3 2 5 3-1v9h8v-9l3 1 2-5-5-3c-1 3-7 3-8 0Z"/>',gift:'<rect x="4" y="9" width="16" height="4" rx="1"/><path d="M6 13v7h12v-7m-6 7V9m0 0C5 9 6 4 9 4c2 0 3 5 3 5Zm0 0c7 0 6-5 3-5-2 0-3 5-3 5Z"/>',coffee:'<path d="M4 9h12v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V9Zm12 1h2a2 2 0 0 1 0 4h-2M8 5l1-2m3 2 1-2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a18 18 0 0 1 0 18m0-18a18 18 0 0 0 0 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="m10 3-1 3-3 1-3 3 2 2-2 2 3 3 3 1 1 3h4l1-3 3-1 3-3-2-2 2-2-3-3-3-1-1-3z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-11 4h4"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',tool:'<path d="M14 7l4 4m-4-4 3-3 3 3-3 3M5 20l11-11M4 18l2 2"/>'};
Object.assign(iconPaths,{down:'<path d="m6 9 6 6 6-6"/>',search:'<circle cx="10.5" cy="10.5" r="5.8"/><path d="m15 15 5 5"/>',income:'<path d="M12 4v11m-4-4 4 4 4-4M5 15v5h14v-5"/>',expense:'<path d="M12 16V5m-4 4 4-4 4 4M5 15v5h14v-5"/>'});
function icon(name){return `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name]||iconPaths.dots}</svg>`;}
const expenseGroups=[
 {name:'דיור וחשבונות',rows:[['rent','שכירות / משכנתא','home'],['hoa','ועד בית','building'],['arnona','ארנונה','tax'],['electric','חשמל','bolt'],['water','מים','drop'],['comms','תקשורת: אינטרנט, סלולר וטלוויזיה','wifi']]},
 {name:'שוטף ומשפחה',rows:[['vehicle','רכב','car'],['groceries','מזון וסופר','basket'],['gas','גז','gas'],['transit','תחבורה ציבורית','car'],['children','ילדים וחינוך','study'],['health','בריאות ותרופות','heart']]},
 {name:'התחייבויות ופנאי',rows:[['insurance','ביטוחים','shield'],['loans','החזרי הלוואות','wallet'],['clothes','ביגוד וטיפוח','shirt'],['dining','מסעדות ופנאי','coffee'],['subscriptions','מנויים','globe'],['gifts','מתנות ואירועים','gift']]},
 {name:'בית ושונות',rows:[['maintenance','תחזוקת הבית','tool'],['vacations','חופשות ונסיעות','globe'],['pets','חיות מחמד','heart'],['misc','שונות','dots']]}
];
const baseExpenses=expenseGroups.flatMap(g=>g.rows.map(r=>({id:r[0],label:r[1],icon:r[2],type:'out'})));
const expenseById=new Map(baseExpenses.map(r=>[r.id,r]));
const incomes=[{id:'work1',label:'הכנסה עיקרית',icon:'brief',type:'in'}, {id:'work2',label:'הכנסה נוספת',icon:'wallet',type:'in'}, {id:'benefits',label:'קצבאות ותמיכות',icon:'heart',type:'in'}, {id:'otherincome',label:'הכנסות אחרות',icon:'plus',type:'in'}];
const storageKey='household-budget/v1';
const MAX=999999999; // agorot per entry
const fmtMoney=new Intl.NumberFormat('he-IL',{minimumFractionDigits:0,maximumFractionDigits:2});
const fmtRate=new Intl.NumberFormat('he-IL',{maximumFractionDigits:1});
const fmtMonth=new Intl.DateTimeFormat('he-IL',{month:'long',year:'numeric',timeZone:'UTC'});
const range=(v,min,max)=>Math.min(max,Math.max(min,v));
// Upper/lower bounds deliberately do not overlap for integer scores.
const scoreBands=[
 {min:0,max:19,label:'רחוק מהיעד',text:'פחות מחמישית מהסכום שהוגדר כיעד.',color:'#ff8d92'},
 {min:20,max:39,label:'התחלה',text:'מחמישית ועד פחות משתי חמישיות מהיעד.',color:'#ffad73'},
 {min:40,max:59,label:'באמצע הדרך',text:'משתי חמישיות ועד פחות משלוש חמישיות מהיעד.',color:'#ffda78'},
 {min:60,max:79,label:'התקדמות טובה',text:'משלוש חמישיות ועד פחות מארבע חמישיות מהיעד.',color:'#e0e786'},
 {min:80,max:100,label:'קרוב ליעד',text:'מארבע חמישיות ומעלה. 100 אומר שהיתרה מכסה את היעד במלואו.',color:'#a5e593'}
];
const scorePalette=[...scoreBands.map(b=>[b.min,b.color]),[100,'#6ee4aa']];
function scoreBand(score){return scoreBands.find(b=>score>=b.min&&score<=b.max);}
function scoreLabel(s){return s.score===null?'אין עדיין ציון':s.balance<0?'גירעון':s.balance===0?'אין יתרה':s.score===100?'היעד כוסה':scoreBand(s.score).label;}
function scoreColor(score){
 const i=scorePalette.findIndex(([point])=>point>score);
 if(i<0)return scorePalette.at(-1)[1];
 const [start,low]=scorePalette[i-1], [end,high]=scorePalette[i];const t=(score-start)/(end-start);
 const color=[1,3,5].map(j=>{
  const a=parseInt(low.slice(j,j+2),16),b=parseInt(high.slice(j,j+2),16);
  return (a+(b-a)*t).toFixed(2);
 });
 return `rgb(${color.join(', ')})`;
}
const validMonth=m=>typeof m==='string'&&/^20\d\d-(0[1-9]|1[0-2])$/.test(m);
const cents=n=>Number.isInteger(n)&&n>0&&n<=MAX;
const asMoney=n=> (n<0?'−':'')+'₪'+fmtMoney.format(Math.abs(n)/100);
const percent=n=>fmtRate.format(n)+'%';
const monthDate=m=>new Date(m+'-01T12:00:00Z');
const monthName=m=>fmtMonth.format(monthDate(m));
const yearMonth=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
const today=yearMonth(new Date());
const defaults=()=>({version:1,mode:'general',target:20,custom:[],months:{},last:today});
let storageError=false;
function load(){
 try{
  const value=localStorage.getItem(storageKey); if(!value) return defaults();
  const raw=JSON.parse(value); if(raw.version!==1)throw Error('version');
  const s=defaults(); s.mode=['general','solo','pair'].includes(raw.mode)?raw.mode:s.mode;
  if(Number.isInteger(raw.target)&&raw.target>=1&&raw.target<=100)s.target=raw.target;
  if(validMonth(raw.last))s.last=raw.last;
  if(Array.isArray(raw.custom)){
   const keys=new Set();
   s.custom=raw.custom.filter(x=>x&&typeof x.id==='string'&&/^c[a-z0-9-]{1,55}$/.test(x.id)&&!keys.has(x.id)&&keys.add(x.id)&&typeof x.label==='string'&&x.label.trim()&&['in','out'].includes(x.type)).slice(0,120).map(x=>({id:x.id,label:x.label.trim().slice(0,42),type:x.type,icon:x.type==='in'?'wallet':'dots'}));
  }
  const existing=new Set(baseExpenses.concat(incomes,s.custom).map(r=>r.id));
  for(const [k,v] of Object.entries(raw.months||{})) if(validMonth(k)&&v&&typeof v==='object'){
   const safe=Object.fromEntries(Object.entries(v).filter(([id,a])=>existing.has(id)&&cents(a)));if(Object.keys(safe).length)s.months[k]=safe;
  }
  return s;
 }catch{storageError=true;return defaults();}
}
let state=load(), month=state.last, dialogReturn=null, activeView='', toastTimer, reportSelection=null, listing=null;
function persist(){
 try {localStorage.setItem(storageKey,JSON.stringify(state));storageError=false;}
 catch {storageError=true;}
 showNotice();return !storageError;
}
function showNotice(){ $('notice').hidden=!storageError; $('notice').textContent=storageError?'הדפדפן לא הצליח לשמור. הנתונים עלולים להיעלם בסגירה.':''; }
function toast(s){clearTimeout(toastTimer);$('toast').textContent=s;toastTimer=setTimeout(()=>$('toast').textContent='',2000);}
function addEl(parent,tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;parent.append(el);return el;}
function makeButton(parent,name,cls,run){const b=addEl(parent,'button',name,cls);b.type='button';b.addEventListener('click',run);return b;}
function categories(){const inc=incomes.map(r=>({...r}));if(state.mode==='pair'){inc[0].label='הכנסה אישית 1';inc[1].label='הכנסה אישית 2';}return inc.concat(baseExpenses,state.custom);}
function stats(key){const items=state.months[key]||{};const rows=categories();let income=0,expense=0,incCount=0,outCount=0;for(const row of rows){const a=items[row.id]||0;if(a&&row.type==='in'){income+=a;incCount++;}else if(a){expense+=a;outCount++;}}
 const balance=income-expense,rate=income?(balance/income)*100:null;
 // In agorot, compare integers before division; an almost-covered target never rounds up to 100.
 const goalNumerator=income*state.target,scaledBalance=balance*100;
 const score=!income||!outCount?null:balance<=0?0:scaledBalance>=goalNumerator?100:
  Math.min(99,Math.floor((scaledBalance*200+goalNumerator)/(2*goalNumerator)));
 return {income,expense,balance,rate,score,incCount,outCount,any:!!(incCount||outCount),
  target:Math.ceil(goalNumerator/100),gap:Math.max(0,Math.ceil((goalNumerator-scaledBalance)/100))};
}
function iconNode(parent,name,cls='ic'){const el=addEl(parent,'span',undefined,cls);el.innerHTML=icon(name);el.setAttribute('aria-hidden','true');return el;}
function contextMonth(root){const el=addEl(root,'p',undefined,'context-month');iconNode(el,'calendar');el.append(monthName(month));return el;}
function render(){
 $('mode-label').textContent={general:'יחידים וזוגות',solo:'משק בית יחיד',pair:'משק בית זוגי'}[state.mode];$('month-text').textContent=monthName(month);
 $('month-label').setAttribute('aria-label',`בחירת חודש ושנה, ${monthName(month)}`);
 $('prev-month').disabled=month==='2000-01';$('next-month').disabled=month==='2099-12';
 const s=stats(month);
 for(const [type,value] of [['income',s.income],['expense',s.expense]]){const label=asMoney(value);$(`${type}-total`).textContent=label;$(`open-${type}`).classList.toggle('long-number',label.length>10);}
 const balanceText=s.any?asMoney(s.balance):'—';
 $('balance').textContent=balanceText;$('balance').classList.toggle('negative',s.balance<0);$('balance').classList.toggle('long-number',balanceText.length>9);
 const scored=s.score!==null,level=scoreLabel(s),meter=$('score-scale');
 $('score').textContent=scored?s.score:'—';$('score-band').textContent=level;
 $('score').style.setProperty('--score-color',scored?scoreColor(s.score):'#d3e5dd');
 meter.style.setProperty('--progress',`${s.score??0}%`);
 meter.style.setProperty('--score-color',scored?scoreColor(s.score):'#d3e5dd');
 meter.dataset.scored=String(scored);meter.setAttribute('aria-hidden',String(!scored));
 if(scored){meter.setAttribute('aria-valuenow',String(s.score));meter.setAttribute('aria-valuetext',`${s.score} מתוך 100, ${level}`);}
 else {meter.removeAttribute('aria-valuenow');meter.removeAttribute('aria-valuetext');}
 const goal=$('goal');goal.replaceChildren();addEl(goal,'b',`יעד חיסכון והשקעה: ${state.target}%`);
 if(!s.income||!s.outCount)addEl(goal,'span','מזינים הכנסה והוצאה כדי לקבל ציון.');
 else if(s.balance<0)addEl(goal,'span','ההוצאות שהוזנו גבוהות מההכנסות.');
 else if(s.gap===0)addEl(goal,'span','היתרה שהוזנה מכסה את היעד.');
 else {const msg=addEl(goal,'span');msg.append('חסרים ');addEl(msg,'span',asMoney(s.gap),'money');msg.append(' ליעד.');}
 showNotice();
}
function selectMonth(key){if(!validMonth(key))return;month=key;state.last=month;persist();render();}
function shiftMonth(n){const d=monthDate(month);d.setUTCMonth(d.getUTCMonth()+n);selectMonth(d.toISOString().slice(0,7));}
function show(title,view,paint,{back=null,focus=null}={}){
 if($('overlay').hidden)dialogReturn=document.activeElement;
 $('toast').textContent='';
 activeView=view;$('sheet').dataset.view=view;$('sheet-title').textContent=title;$('content').replaceChildren();$('overlay').hidden=false;$('app').inert=true;
 $('back').hidden=!back;$('back').onclick=back;
 paint($('content'));$('content').scrollTop=0;
 (focus?$(focus):$('close'))?.focus({preventScroll:true});
 updateViewport();
}
function closeDialog(){
 $('overlay').hidden=true;$('app').inert=false;activeView='';listing=null;
 const returnTo=dialogReturn;dialogReturn=null;
 if(returnTo?.isConnected)returnTo.focus({preventScroll:true});
 else $('month-label').focus({preventScroll:true});
}
function labeled(form,label,id,inputOptions={}){
 const node=addEl(form,'label',label);node.htmlFor=id;const f=addEl(form,'input');f.id=id;Object.assign(f,inputOptions);return f;
}
function errorMessage(form){const e=addEl(form,'p',undefined,'err');e.setAttribute('role','alert');return e;}
function setError(el,msg,field){
 el.textContent=msg;
 if(!field)return;
 if(field.getAttribute('aria-invalid')==='true'){field.focus();return;}
 field.setAttribute('aria-invalid','true');el.id='field-error';
 const original=field.getAttribute('aria-describedby');field.setAttribute('aria-describedby',[original,'field-error'].filter(Boolean).join(' '));
 field.addEventListener('input',()=>{el.textContent='';field.removeAttribute('aria-invalid');if(original)field.setAttribute('aria-describedby',original);else field.removeAttribute('aria-describedby');},{once:true});
 field.focus();
}
function amountInput(form,label,id,value){
 const wrap=addEl(form,'div',undefined,'amount-field');
 const f=labeled(wrap,label,id,{inputMode:'decimal',dir:'ltr',value:value?String(value/100):'',placeholder:'0',autocomplete:'off',maxLength:11});
 addEl(wrap,'span','₪','currency').setAttribute('aria-hidden','true');
 return f;
}
const amountError='יש להזין סכום חיובי, ללא מפרידי אלפים ועד שתי ספרות אחרי הנקודה.';
function parseAmount(value){const raw=value.trim().replace(',', '.'); if(!raw)return 0;if(!/^\d{1,7}(\.\d{1,2})?$/.test(raw))return null;const [a,b='']=raw.split('.');const valueCents=Number(a)*100+Number(b.padEnd(2,'0'));return valueCents<=MAX?valueCents:null;}
function assign(id,amount){if(amount){state.months[month]??={};state.months[month][id]=amount;}else if(state.months[month]){delete state.months[month][id];if(!Object.keys(state.months[month]).length)delete state.months[month];}}
const searchKey=s=>s.normalize('NFKD').replace(/[\u0591-\u05c7\u0022\u0027\u2019\u05f3\u05f4]/g,'').toLowerCase().trim();
const searchAliases={rent:'שכר דירה שכר דירת שכד שכ״ד משכנתה',hoa:'ועד בניין ועד בנין',comms:'טלוויזיה טלויזיה טלפון סלולאר תקשורת ספק סיבים tv',groceries:'קניות מזון מכולת סופרמרקט אוכל',vehicle:'אוטו דלק חניה חנייה',work1:'שכר משכורת עבודה',work2:'שכר משכורת עבודה',dining:'אוכל בחוץ בתי קפה',children:'בית ספר גנים קייטנות',insurance:'ביטוח',subscriptions:'מינוי מנוי',maintenance:'תיקונים שיפוצים'};
function categoryGroups(type){
 const all=categories();
 const groups=type==='in'?[{label:'הכנסות חודשיות',rows:all.filter(r=>incomes.some(i=>i.id===r.id))}]:expenseGroups.map(g=>({label:g.name,rows:g.rows.map(r=>expenseById.get(r[0]))}));
 const custom=state.custom.filter(x=>x.type===type);
 if(custom.length)groups.push({label:'הסעיפים שלי',rows:custom});
 return groups;
}
function categoryRow(root,r){
 const b=makeButton(root,undefined,`category-row ${r.type}${state.custom.some(x=>x.id===r.id)?' custom':''}`,()=>{
  listing.scroll=$('category-area').scrollTop;listing.row=r.id;edit(r.id);
 });
 b.dataset.category=r.id;
 iconNode(b,r.icon,'stamp ic');addEl(b,'span',r.label,'category-name');
 const n=state.months[month]?.[r.id];addEl(b,'span',n?asMoney(n):'הזנה',n?'category-value money':'category-value');iconNode(b,'left','go ic');
 return b;
}
function openCategories(type,restore=false){
 if(!restore||listing?.type!==type)listing={type,query:'',only:false,scroll:0,row:null};
 const isIn=type==='in';
 show(isIn?'הכנסות':'הוצאות','categories',root=>{
  const tool=addEl(root,'div',undefined,'list-tools');
  const meta=addEl(tool,'div',undefined,'list-meta');contextMonth(meta);const count=addEl(meta,'span',undefined,'list-count');count.setAttribute('role','status');
  const wrapper=addEl(tool,'div',undefined,'search-label-inline');
  const field=labeled(wrapper,'חיפוש סעיף','category-search',{type:'search',className:'search',value:listing.query,placeholder:isIn?'למשל: משכורת':'למשל: סופר או חשמל',autocomplete:'off',enterKeyHint:'search'});
  iconNode(wrapper,'search','search-icon ic');
  const actions=addEl(tool,'div',undefined,'list-actions');
  const create=makeButton(actions,'סעיף חדש','list-action',()=>{listing.scroll=$('category-area').scrollTop;listing.row=null;customEditor(type);});
  const plus=document.createElement('span');plus.innerHTML=icon('plus');plus.className='ic';create.prepend(plus);
  const filter=makeButton(actions,'סעיפים שמולאו','list-toggle',()=>{listing.only=!listing.only;draw();area.scrollTop=0;});
  filter.setAttribute('aria-controls','category-area');
  const area=addEl(root,'div',undefined,'category-area');area.id='category-area';
  function draw(){
   filter.setAttribute('aria-pressed',String(listing.only));area.replaceChildren();
   const tokens=searchKey(listing.query).split(/\s+/).filter(Boolean);const vals=state.months[month]||{};
   let found=0;
   for(const group of categoryGroups(type)){
    const items=group.rows.filter(r=>{
     const name=searchKey(`${r.label} ${searchAliases[r.id]||''} ${group.label}`);
     return (!listing.only||vals[r.id])&&tokens.every(word=>name.includes(word));
    });
    if(!items.length)continue;
    const section=addEl(area,'section',undefined,'cat-group');addEl(section,'h3',group.label);
    const list=addEl(section,'div',undefined,'cat-list');for(const item of items){categoryRow(list,item);found++;}
   }
   count.textContent=found===1?'סעיף אחד':`${found} סעיפים`;
   if(!found)addEl(area,'p',listing.only&&!tokens.length?'עדיין אין סעיפים שמולאו בחודש הזה. אפשר לכבות את הסינון כדי להזין סכום.':'לא נמצאו סעיפים. אפשר לשנות את החיפוש או להוסיף סעיף חדש.','empty-cats');
  }
  field.addEventListener('input',()=>{listing.query=field.value;draw();area.scrollTop=0;});
  field.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();area.querySelector('.category-row')?.focus();}});
  draw();area.scrollTop=listing.scroll;
 });
 if(restore){const row=listing.row&&$('category-area').querySelector(`[data-category="${listing.row}"]`);if(row){row.focus({preventScroll:true});row.scrollIntoView({block:'nearest'});}else $('close')?.focus({preventScroll:true});}
}
function backToCategories(type){openCategories(type,true);}
function edit(id){const r=categories().find(x=>x.id===id);if(!r)return;
 show(r.label,'edit',root=>{
  contextMonth(root);
  const form=addEl(root,'form');const existing=state.months[month]?.[id];
  const amount=amountInput(form,r.type==='in'?'סכום הכנסה חודשי':'סכום הוצאה חודשי','amount',existing);
  const help=addEl(form,'p',existing?'שמירה מחליפה רק את הסכום של הסעיף בחודש הזה.':'מזינים את הסכום הכולל לסעיף בחודש הזה.','field-help');help.id='amount-info';amount.setAttribute('aria-describedby',help.id);
  const err=errorMessage(form);
  const row=addEl(form,'div',undefined,'actions');addEl(row,'button','שמירת סכום','primary').type='submit';
  if(existing)makeButton(row,'ניקוי סכום','secondary',()=>{assign(id,0);const ok=persist();render();backToCategories(r.type);toast(ok?'הסכום נוקה מהחודש':'לא ניתן לשמור בדפדפן');});
  if(state.custom.some(custom=>custom.id===r.id))makeButton(row,'עריכת סעיף','secondary',()=>customEditor(r.type,r));
  form.addEventListener('submit',e=>{e.preventDefault();const n=parseAmount(amount.value);if(n===null){setError(err,amountError,amount);return;}
   if(!n&&!existing){setError(err,'יש להזין סכום גדול מאפס.',amount);return;}
   if(!n&&existing){setError(err,'כדי להסיר סכום קיים, בוחרים בניקוי סכום.',amount);return;}
   assign(id,n);const ok=persist();render();backToCategories(r.type);toast(ok?'הסכום נשמר':'לא ניתן לשמור בדפדפן');});
 },{back:()=>backToCategories(r.type),focus:'amount'});
}
function customEditor(type,existing){
 const isIn=type==='in';
 show(existing?'עריכת סעיף':(isIn?'סעיף הכנסה חדש':'סעיף הוצאה חדש'),'custom',root=>{
  contextMonth(root);
  addEl(root,'p',existing?'שם הסעיף חל על כל החודשים. הסכום חל רק על החודש הזה.':'הסעיף יופיע בכל החודשים. סכום שתזינו יישמר רק בחודש הזה.');
  const form=addEl(root,'form');form.noValidate=true;const name=labeled(form,'שם הסעיף','category-name',{maxLength:42,value:existing?.label||'',placeholder:isIn?'למשל: עבודה צדדית':'למשל: שיעורי שחייה',autocomplete:'off'});
  const old=existing?state.months[month]?.[existing.id]:0;
  const amount=amountInput(form,'סכום חודשי (לא חובה)','custom-amount',old);
  const err=errorMessage(form);
  const row=addEl(form,'div',undefined,'actions');addEl(row,'button','שמירת סעיף','primary').type='submit';
  if(existing)makeButton(row,'מחיקת סעיף','danger',()=>removeCategory(existing));
  form.addEventListener('submit',e=>{e.preventDefault();const label=name.value.trim();const n=parseAmount(amount.value);
   if(!label||label.length>42){setError(err,'יש להזין שם לסעיף, עד 42 תווים.',name);return;}
   if(categories().some(r=>r.type===type&&r.id!==existing?.id&&searchKey(r.label)===searchKey(label))){setError(err,'כבר קיים סעיף בשם הזה.',name);return;}
   if(n===null){setError(err,amountError,amount);return;}
   if(!existing&&state.custom.length>=120){setError(err,'יש מקום לעד 120 סעיפים אישיים.',name);return;}
   const id=existing?.id||'c'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2));
   if(existing)state.custom.find(r=>r.id===id).label=label;else state.custom.push({id,label,type,icon:isIn?'wallet':'dots'});
   assign(id,n);const ok=persist();render();listing.query='';listing.only=false;listing.row=id;backToCategories(type);toast(ok?'הסעיף נשמר':'לא ניתן לשמור בדפדפן');
  });
 },{back:()=>existing?edit(existing.id):backToCategories(type),focus:'category-name'});
}
function removeCategory(r){show('מחיקת סעיף','confirm',root=>{addEl(root,'p',`מחיקת "${r.label}" תסיר את הסעיף ואת הסכומים שלו מכל החודשים.`,'confirm-note');const row=addEl(root,'div',undefined,'actions');makeButton(row,'ביטול','secondary',()=>customEditor(r.type,r));makeButton(row,'מחיקה מכל החודשים','danger',()=>{state.custom=state.custom.filter(x=>x.id!==r.id);for(const key of Object.keys(state.months)){delete state.months[key][r.id];if(!Object.keys(state.months[key]).length)delete state.months[key];}const ok=persist();render();listing.row=null;backToCategories(r.type);toast(ok?'הסעיף נמחק':'לא ניתן לשמור בדפדפן');});},{back:()=>customEditor(r.type,r)});}
function settings(){show('הגדרות','settings',root=>{
 const form=addEl(root,'form');form.noValidate=true;
 const group=addEl(form,'fieldset');addEl(group,'legend','סוג משק הבית');const seg=addEl(group,'div',undefined,'seg');
 for(const [key,name] of [['general','כללי'],['solo','יחיד/ה'],['pair','זוג']]){const label=addEl(seg,'label',name);const radio=addEl(label,'input');Object.assign(radio,{type:'radio',name:'mode',value:key,checked:state.mode===key});}
 const target=labeled(form,'יעד חיסכון והשקעה (% מההכנסה נטו)','target',{inputMode:'numeric',dir:'ltr',value:String(state.target),maxLength:3});
 addEl(form,'p','20% הוא יעד התחלתי, לא הוראה. היעד שנבחר משמש לחישוב הציון בכל החודשים.','small');
 const err=addEl(form,'p',undefined,'err');err.setAttribute('role','alert');const row=addEl(form,'div',undefined,'actions');addEl(row,'button','שמירת הגדרות','primary').type='submit';
 form.addEventListener('submit',e=>{e.preventDefault();const n=Number(target.value);if(!/^\d{1,3}$/.test(target.value.trim())||n<1||n>100){setError(err,'יש לבחור יעד של 1% עד 100%.',target);return;}state.target=n;state.mode=form.elements.mode.value;const ok=persist();closeDialog();render();toast(ok?'ההגדרות נשמרו':'לא ניתן לשמור בדפדפן');});
 });}
function monthPicker(){show('בחירת חודש ושנה','months',root=>{
 const form=addEl(root,'form');const fields=addEl(form,'div',undefined,'month-selects');
 function dropdown(id,label){const wrap=addEl(fields,'div');const l=addEl(wrap,'label',label);l.htmlFor=id;const d=addEl(wrap,'select');d.id=id;return d;}
 const mm=dropdown('jump-month','חודש'),yy=dropdown('jump-year','שנה');
 const onlyMonth=new Intl.DateTimeFormat('he-IL',{month:'long',timeZone:'UTC'});
 for(let i=1;i<=12;i++){const key=String(i).padStart(2,'0');addEl(mm,'option',onlyMonth.format(monthDate('2026-'+key))).value=key;}
 for(let y=2000;y<=2099;y++)addEl(yy,'option',String(y)).value=String(y);
 [yy.value,mm.value]=month.split('-');
 const row=addEl(form,'div',undefined,'actions');addEl(row,'button','פתיחת חודש','primary').type='submit';makeButton(row,'החודש הנוכחי','secondary',()=>{selectMonth(today);closeDialog();});
 form.addEventListener('submit',e=>{e.preventDefault();selectMonth(yy.value+'-'+mm.value);closeDialog();});
 const previous=Object.keys(state.months).sort().reverse();if(previous.length){addEl(root,'h3','חודשים עם נתונים','report-title');const list=addEl(root,'div',undefined,'history-list');for(const m of previous){const b=makeButton(list,monthName(m),'menu-row history-item',()=>{selectMonth(m);closeDialog();});if(m===month)b.setAttribute('aria-current','date');addEl(b,'span',asMoney(stats(m).balance),'money');}}
 });}
function privacy(){show('פרטיות ושמירה','privacy',root=>{
 addEl(root,'p','הסכומים והקטגוריות שהוזנו נשמרים בדפדפן הזה בלבד. אין חשבון, אין העלאת נתונים ואין סנכרון עם מכשיר של בן או בת הזוג.');
 addEl(root,'p','כל מי שיש לו גישה לדפדפן הזה יכול לפתוח את האפליקציה ולראות את הנתונים. גלישה פרטית, מחיקת נתוני אתר או מעבר לדפדפן אחר עלולים לגרום לכך שהנתונים לא יהיו זמינים.');
 });}
function menu(){show('תפריט','menu',root=>{for(const [name,i,fn] of [['חודשים עם נתונים','calendar',monthPicker],['דוח חודשי מצטבר','chart',report],['הגדרות','settings',settings],['פרטיות ושמירה','lock',privacy]]){const b=makeButton(root,name,'menu-row',fn);const stamp=document.createElement('span');stamp.innerHTML=icon(i);b.prepend(stamp);}});}
function statRow(parent,key,value,cls){const d=addEl(parent,'div');addEl(d,'dt',key);addEl(d,'dd',value,cls);}
function detail(){show('פירוט וחישוב הציון','detail',root=>{
 const s=stats(month);addEl(root,'p',monthName(month)+' · כל הסכומים בשקלים');
 const dl=addEl(root,'dl',undefined,'details');statRow(dl,'הכנסות נטו',asMoney(s.income),'money');statRow(dl,'הוצאות',asMoney(s.expense),'money');statRow(dl,'יתרה',asMoney(s.balance),'money');statRow(dl,'סכום היעד',s.income?asMoney(s.target):'—','money');statRow(dl,'אחוז מההכנסה שנותר',s.rate===null?'—':percent(s.rate),'money');
 if(s.score===null)statRow(dl,'ציון ליעד','אין עדיין ציון');
 else statRow(dl,'ציון ליעד',`${s.score} / 100`,'money');
 addEl(root,'h3','מה אומר הציון?','report-title');
 if(s.score===null)addEl(root,'p','כדי לקבל ציון, מזינים לפחות הכנסה אחת והוצאה אחת.');
 else if(s.balance<0)addEl(root,'p','החודש בגירעון: ההוצאות גבוהות מההכנסות. הציון הוא 0.');
 else if(s.balance===0)addEl(root,'p','ההכנסות וההוצאות שוות. לא נשאר כסף ליעד ולכן הציון הוא 0.');
 const legend=addEl(root,'ul',undefined,'score-legend');
 for(const band of scoreBands){
  const item=addEl(legend,'li');item.style.setProperty('--band-color',band.color);
  if(s.score!==null&&scoreBand(s.score)===band)item.setAttribute('aria-current','true');
  const limits=addEl(item,'b',`${band.min}–${band.max}`,'score-limits');limits.dir='ltr';
  const desc=addEl(item,'div');addEl(desc,'strong',band.label);
  if(item.hasAttribute('aria-current'))addEl(desc,'span','הטווח שלך','current-band');
  addEl(desc,'p',band.text);
 }
 addEl(root,'h3','איך החישוב עובד?','report-title');
 addEl(root,'p',`סכום היעד הוא ${state.target}% מההכנסות נטו. מחלקים את היתרה בסכום היעד ומכפילים ב־100. הציון מעוגל למספר השלם הקרוב ומוגבל ל־0–100. אם היתרה עדיין לא מכסה את היעד, הציון המרבי הוא 99.`);
 addEl(root,'p','לדוגמה: אם סכום היעד הוא 1,000 ₪ ונשארו 670 ₪ אחרי הוצאות, הציון הוא 67. פירוש הטווח נקבע לפי הציון המעוגל.');
 addEl(root,'p','הציון מבוסס רק על מה שהוזן. יתרה חיובית אינה כסף שבאמת הופרש לחיסכון או להשקעה, והציון אינו מדד לבריאות פיננסית.','small');
 const data=state.months[month]||{};
 for(const [type,label] of [['in','פירוט הכנסות'],['out','פירוט הוצאות']]){const rows=categories().filter(r=>r.type===type&&data[r.id]);if(!rows.length)continue;const d=addEl(root,'details',undefined,'breakdown');addEl(d,'summary',label);for(const r of rows){const line=addEl(d,'div',undefined,'item-summary');addEl(line,'span',r.label);addEl(line,'span',asMoney(data[r.id]),'money');}}
 });}
function report(){show('דוח חודשי מצטבר','report',root=>{
 const available=Object.keys(state.months).sort();
 addEl(root,'p','מסמנים את החודשים שרוצים לכלול, גם אם הם לא רצופים. החישובים מבוססים רק על הסכומים שהוזנו.');
 if(!available.length){addEl(root,'p','אין עדיין חודשים עם נתונים. אחרי הזנת הכנסה או הוצאה אפשר לחזור לדוח.','report-empty');return;}
 const selected=new Set(reportSelection===null?available:[...reportSelection].filter(m=>available.includes(m)));
 const controls=addEl(root,'details',undefined,'report-controls');controls.open=true;const ctrlLabel=addEl(controls,'summary');
 const buttons=addEl(controls,'div',undefined,'tab-buttons');const checkList=addEl(controls,'div',undefined,'months-box');const checks=[];
 const out=addEl(root,'div');
 function update(){ctrlLabel.textContent=`בחירת חודשים · ${selected.size} מתוך ${available.length}`;drawReport(out,available.filter(m=>selected.has(m)));}
 makeButton(buttons,'בחירת הכול','secondary',()=>{for(const [m,box] of checks){selected.add(m);box.checked=true;}reportSelection=null;update();});
 makeButton(buttons,'ניקוי בחירה','secondary',()=>{selected.clear();for(const [,box] of checks)box.checked=false;reportSelection=new Set(selected);update();});
 for(const m of [...available].reverse()){
  const l=addEl(checkList,'label',undefined,'month-check');const box=addEl(l,'input');box.type='checkbox';box.checked=selected.has(m);box.addEventListener('change',()=>{if(box.checked)selected.add(m);else selected.delete(m);reportSelection=new Set(selected);update();});addEl(l,'span',monthName(m));checks.push([m,box]);
 }
 update();
 });}
function drawReport(out,selected){
 out.replaceChildren();if(!selected.length){addEl(out,'p','יש לבחור לפחות חודש אחד כדי להציג גרף ותובנות.','report-empty');return;}
 const months=selected.map(key=>({key,...stats(key)}));const income=months.reduce((a,m)=>a+m.income,0), expense=months.reduce((a,m)=>a+m.expense,0), balance=income-expense;
 addEl(out,'h3',months.length===1?'סיכום לחודש שנבחר':`סיכום ל־${months.length} חודשים שנבחרו`,'report-title');
 const dl=addEl(out,'dl',undefined,'details');statRow(dl,'סך הכנסות',asMoney(income),'money');statRow(dl,'סך הוצאות',asMoney(expense),'money');statRow(dl,'יתרה מצטברת',asMoney(balance),'money');statRow(dl,'ממוצע הוצאות לחודש',asMoney(Math.round(expense/months.length)),'money');
 addEl(out,'h3','הכנסות והוצאות לאורך זמן','report-title');const key=addEl(out,'div',undefined,'chart-key');for(const [n,c] of [['הכנסות',''],['הוצאות',' out']]){const item=addEl(key,'span');addEl(item,'i',undefined,'key'+c);item.append(n);}
 const chart=addEl(out,'div',undefined,'chart');const max=Math.max(1,...months.flatMap(m=>[m.income,m.expense]));
 for(const m of months){const row=addEl(chart,'div',undefined,'chart-row');addEl(row,'div',monthName(m.key),'chart-month');for(const [val,c,n] of [[m.income,'','הכנסות'],[m.expense,' out','הוצאות']]){const bar=addEl(row,'div',undefined,'barline');bar.setAttribute('role','img');bar.setAttribute('aria-label',n+': '+asMoney(val));const trough=addEl(bar,'span',undefined,'bar-trough');trough.setAttribute('aria-hidden','true');const b=addEl(trough,'span',undefined,'barfill'+c);b.style.width=`${val/max*100}%`;addEl(bar,'span',asMoney(val),'money');}}
 addEl(out,'h3','מה אפשר ללמוד','report-title');const notes=addEl(out,'ul',undefined,'insights');
 const incomplete=months.filter(m=>!m.income||!m.outCount).length;
 if(incomplete)addEl(notes,'li',`ב־${incomplete} מהחודשים שנבחרו חסרה הכנסה או הוצאה. הגרף מציג את מה שהוזן, ולא בהכרח את התקציב המלא.`);
 if(income>0){const a=balance/income*100;const target=Math.round(income*state.target/100);if(!incomplete){if(balance>=target)addEl(notes,'li',`היתרה המצטברת היא ${percent(a)} מההכנסה. היא מכסה את יעד ההפרשה של ${state.target}%, לפני הוצאות שלא הוזנו.`);else if(balance>=0)addEl(notes,'li',`נותרו ${percent(a)} מההכנסה. כדי להגיע ליעד של ${state.target}% לפי הנתונים שהוזנו, נדרשת יתרה גדולה ב־${asMoney(target-balance)}.`);else addEl(notes,'li',`ההוצאות גבוהות מההכנסות ב־${asMoney(-balance)}. כדאי להתחיל בבדיקת הקטגוריה הגדולה ביותר ובסקירת חיובים שחוזרים.`);}}
 const ranked=categories().filter(r=>r.type==='out').map(r=>({label:r.label,value:months.reduce((a,m)=>a+(state.months[m.key]?.[r.id]||0),0)})).sort((a,b)=>b.value-a.value);
 if(ranked[0]?.value>0){const top=ranked[0];addEl(notes,'li',`סעיף ההוצאה הגדול ביותר שהוזן: ${top.label}, ${asMoney(top.value)} (${percent(top.value/expense*100)} מההוצאות).`);}
 if(months.length>1&&!incomplete){const first=months[0],last=months[months.length-1],delta=last.expense-first.expense;addEl(notes,'li',delta===0?`ההוצאות בחודש הראשון ובאחרון שנבחרו זהות: ${asMoney(last.expense)}.`:`ההוצאות ב${monthName(last.key)} היו ${delta>0?'גבוהות':'נמוכות'} ב־${asMoney(Math.abs(delta))} לעומת ${monthName(first.key)}.`);}
 if(!notes.children.length)addEl(notes,'li','כדאי להשלים הכנסות והוצאות כדי לראות התקדמות ליעד.');
 addEl(out,'p','הדוח נוצר במכשיר ולא נשלח לשום שירות.','small');
}
const buttonMap={menu:'menu','report-icon':'chart','prev-month':'right','next-month':'left','month-icon':'calendar','down-icon':'down',close:'x',back:'right','income-icon':'income','expense-icon':'expense','income-go':'left','expense-go':'left','lock-icon':'lock'};
for(const [id,which] of Object.entries(buttonMap))$(id).innerHTML=icon(which);
for(const [id,fn] of Object.entries({menu,'report-open':report,'prev-month':()=>shiftMonth(-1),'next-month':()=>shiftMonth(1),'month-label':monthPicker,close:closeDialog,'open-income':()=>openCategories('in'),'open-expense':()=>openCategories('out'),details:detail}))$(id).addEventListener('click',fn);
function updateViewport(){const v=window.visualViewport;const o=$('overlay');if(!v||o.hidden)return;const adjust=window.innerHeight-v.height>60;o.classList.toggle('adjusted',adjust);if(adjust){o.style.setProperty('--vv-height',`${Math.round(v.height)}px`);o.style.setProperty('--vv-top',`${Math.round(v.offsetTop)}px`);}}
window.visualViewport?.addEventListener('resize',updateViewport);window.visualViewport?.addEventListener('scroll',updateViewport);
$('overlay').addEventListener('click',e=>{if(e.target===$('overlay'))closeDialog();});
document.addEventListener('keydown',e=>{
 if(!activeView)return;if(e.key==='Escape'){e.preventDefault();closeDialog();return;}
 if(e.key!=='Tab')return;
 const focusables=[...$('sheet').querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),summary')].filter(x=>x.getClientRects().length);
 if(e.shiftKey&&document.activeElement===focusables[0]){e.preventDefault();focusables.at(-1)?.focus();}
 else if(!e.shiftKey&&document.activeElement===focusables.at(-1)){e.preventDefault();focusables[0]?.focus();}
});
render();
