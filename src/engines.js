// AskCupid client-side engines — real logic, sample data, localStorage persistence.
// No real payments, auth, video or external AI API. AI moderator is rule-based demo.
const store={
 get(k,f){try{const v=localStorage.getItem('askcupid:'+k);return v?JSON.parse(v):f}catch{return f}},
 set(k,v){try{localStorage.setItem('askcupid:'+k,JSON.stringify(v))}catch{}}
}
export const rates={ '₦':1,'GH₵':9.5,'KSh ':11.5,'R':82,'£':1950,'$':1550,'€':1680 } // sample NGN per unit
export const convert=(amount,from,to)=>Math.round(amount*(rates[from]||1)/(rates[to]||1)*100)/100
export function matchScore(person,criteria={}){let s=50;const why=[]
 if(criteria.area&&criteria.area!=='All'){if(person.area===criteria.area){s+=22;why.push('city match')}else s-=8}
 if(criteria.lang&&person.lang.toLowerCase().includes(criteria.lang.toLowerCase())){s+=14;why.push('language match')}
 if(criteria.device&&person.device===criteria.device){s+=8;why.push('device match')}
 s+=Math.round((person.score-88)*0.8);if(person.score>=94)why.push('high reputation')
 return{score:Math.max(5,Math.min(99,s)),why}}
export function screenerScore(answers){const yes=answers.filter(Boolean).length;return{score:Math.round(yes/Math.max(1,answers.length)*100),pass:yes>=Math.ceil(answers.length*0.66),yes,total:answers.length}}
export function scheduleInZones(date=new Date()){return['Africa/Lagos','Africa/Accra','Africa/Nairobi','Africa/Johannesburg','Europe/London','America/Toronto'].map(tz=>({tz,time:new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',weekday:'short',day:'numeric',month:'short'}).format(date)}))}
export const wallet={
 list(){return store.get('wallet',[])},
 add(entry){const all=[{id:Date.now(),at:new Date().toISOString(),status:'Queued · SIMULATED',...entry},...this.list()];store.set('wallet',all);return all},
 balances(seed=[]){const b={};[...seed,...this.list()].forEach(e=>{b[e.currency]=(b[e.currency]||0)+e.amount});return b}
}
export function searchTranscripts(items,q){if(!q.trim())return items.map(i=>({item:i,parts:[i[0]]}))
 const needle=q.toLowerCase();return items.filter(i=>(i.join(' ')).toLowerCase().includes(needle)).map(i=>{const text=i[0],idx=text.toLowerCase().indexOf(needle);return{item:i,parts:idx<0?[text]:[text.slice(0,idx),text.slice(idx,idx+q.length),text.slice(idx+q.length)]}})}
export function surveyNext(question,answer){const a=String(answer).toLowerCase()
 if(question.id==='freq')return a.includes('daily')||a.includes('weekly')?{id:'trust',text:'What breaks your trust when a transfer fails?'}:{id:'barrier',text:'What stops you using mobile banking more?'}
 if(question.id==='trust')return{id:'fix',text:'What would the app need to show you to feel safe again?'}
 return{id:'done',text:'Thank you, Cupid — survey complete (sample).'}}
export function aiModeratorFollowUp(text){const t=text.toLowerCase()
 if(/fail|hanging|stuck|lost/.test(t))return'You mentioned a failed or hanging transfer — walk me through the last time, step by step. (Demo AI, rule-based)'
 if(/data|network|slow/.test(t))return'Data and network came up — how does that change when or where you use the app? (Demo AI, rule-based)'
 if(/charge|fee|price|cost|surprise/.test(t))return'On charges — what would fair, clear pricing look like to you? (Demo AI, rule-based)'
 if(/language|mother|english/.test(t))return'Language matters here — which words or screens confuse people most? (Demo AI, rule-based)'
 if(/trust|safe|scam/.test(t))return'On trust — what proof do you look for before you press pay? (Demo AI, rule-based)'
 return'Tell me more — what happened next, and how did it feel? (Demo AI, rule-based)'}
export function fraudChecks(person,all=[]){const flags=[]
 if(all.filter(p=>p.alias===person.alias).length>1)flags.push('duplicate alias')
 if(person.score<88)flags.push('low reputation')
 if(!person.lang)flags.push('missing language')
 if(!person.device)flags.push('missing device')
 return{flags,risk:flags.length===0?'Low':flags.length===1?'Medium':'High',checks:['identity','device','duplicate scan','screener consistency','location plausibility']}}
export async function consentRecord(name){const at=new Date().toISOString();const raw=`${name}|${at}|askcupid-sample-consent`
 let hash='unavailable';try{const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));hash=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}catch{}
 const rec={name,at,hash:hash.slice(0,24),sample:true};const all=[rec,...store.get('consent',[])];store.set('consent',all);return rec}
export function showRate(sessions){const done=sessions.filter(s=>s.attended).length;return{rate:sessions.length?Math.round(done/sessions.length*100):0,done,total:sessions.length}}
export const taskTracker={
 start(id){store.set('task:'+id,{started:Date.now(),clicks:0})},
 click(id){const t=store.get('task:'+id,{started:Date.now(),clicks:0});t.clicks++;store.set('task:'+id,t);return t},
 finish(id){const t=store.get('task:'+id,{started:Date.now(),clicks:0});const secs=Math.round((Date.now()-t.started)/1000);const rec={id,secs,clicks:t.clicks,at:new Date().toISOString()};store.set('tasks',[rec,...store.get('tasks',[])]);return rec}
}
export function download(name,content,type='application/json'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
export const toCSV=rows=>rows.map(r=>r.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n')
export {store}
