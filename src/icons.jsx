import React from 'react'
/* AskCupid icon system — original hand-drawn line icons.
   Plum wobbly stroke, orange accents, soft milk/plum blob. Not copied from reference. */
const P={
popper:<><path className="draw" d="M14 52 L30 24 q8-4 12 3 q2 6-4 10 L24 54 q-6 4-9 1 q-3-2-1-3Z"/><path className="draw" d="M30 24 q7 6 8 13"/><path className="accent draw" d="M21 44 q6 2 10-3 M26 35 q5 2 8-2"/><path className="accent draw" d="M45 18 l4-8 M51 25 l8-4 M42 11 l-1-7 M55 16 l6-6"/><circle className="dot" cx="52" cy="8" r="2"/><circle className="dot" cx="59" cy="27" r="2"/><circle className="dot" cx="38" cy="6" r="1.8"/></>,
target:<><circle className="draw" cx="29" cy="35" r="19"/><circle className="draw thin" cx="29" cy="35" r="11"/><circle className="dot" cx="29" cy="35" r="3.2"/><path className="accent draw" d="M36 28 L54 10"/><path className="accent draw" d="M54 10 l-9 1 M54 10 l-1 9"/><path className="accent draw" d="M47 17 l4-4 M50 22 l5-5"/></>,
signal:<><circle className="dot plum" cx="32" cy="42" r="3.4"/><path className="draw" d="M22 36 q10-9 20 0"/><path className="accent draw" d="M16 28 q16-15 32 0"/><path className="draw thin" d="M11 20 q21-19 42 0"/><path className="accent draw" d="M32 46 v8"/></>,
quote:<><path className="draw" d="M15 18 q17-3 34 0 q3 13 0 25 q-13 3-23 1 l-9 8 q1-6 0-9 q-4-12-2-25Z"/><path className="accent draw" d="M24 27 q-4 6 1 9 M36 27 q-4 6 1 9"/><circle className="dot" cx="25" cy="26" r="2.4"/><circle className="dot" cx="37" cy="26" r="2.4"/></>,
ask:<><circle className="draw" cx="32" cy="32" r="20"/><path className="accent draw" d="M25 25 q2-7 9-6 q7 1 6 7 q-1 5-7 7 q-2 1-2 5"/><circle className="dot plum" cx="31" cy="45" r="2.6"/></>,
arrowUp:<><path className="accent draw" d="M32 52 V14"/><path className="draw" d="M18 28 L32 13 L46 28"/><path className="draw thin" d="M20 54 h24"/></>,
cat:<><path className="draw" d="M20 26 L17 13 L29 20 M44 26 L47 13 L35 20"/><path className="draw" d="M18 34 q0-14 14-14 q14 0 14 14 q0 15-14 15 q-14 0-14-15Z"/><circle className="dot plum" cx="26" cy="34" r="2"/><circle className="dot plum" cx="38" cy="34" r="2"/><path className="accent draw" d="M29 41 h6 l-3 3Z M32 44 q-2 3-6 2 M32 44 q2 3 6 2"/><path className="draw thin" d="M10 38 h11 M12 45 l10-2 M54 38 H43 M52 45 L42 43"/></>,
message:<><path className="draw" d="M14 16 q18-3 36 0 q3 12 0 24 q-14 3-24 1 l-9 8 q1-6 0-9 q-5-12-3-24Z"/><path className="accent draw" d="M22 26 h20 M22 33 h13"/></>,
email:<><path className="draw" d="M12 20 q20-3 40 0 q2 12 0 24 q-20 3-40 0 q-2-12 0-24Z"/><path className="accent draw" d="M13 22 L32 36 L51 21"/></>,
calendar:<><path className="draw" d="M15 18 q17-3 34 0 q2 16 0 30 q-17 3-34 0 q-2-16 0-30Z"/><path className="draw" d="M15 27 h34 M23 13 v9 M41 13 v9"/><path className="accent draw" d="M24 40 l5 5 l11-11"/></>,
wallet:<><path className="draw" d="M14 22 q18-3 36 0 q2 11 0 24 q-18 3-36 0 q-2-12 0-24Z"/><path className="draw" d="M14 27 q10-6 20-7 l16 2"/><path className="accent draw" d="M38 34 h12 q2 4 0 8 H38 q-3-4 0-8Z"/><circle className="dot" cx="44" cy="38" r="2"/></>,
shield:<><path className="draw" d="M32 11 q9 5 17 5 q1 18-6 26 q-5 6-11 9 q-7-3-11-9 q-7-8-6-26 q8 0 17-5Z"/><path className="accent draw" d="M23 32 l6 6 l12-13"/></>,
search:<><circle className="draw" cx="28" cy="28" r="15"/><path className="accent draw" d="M39 39 L52 52"/><path className="draw thin" d="M21 25 h14 M21 32 h9"/></>,
survey:<><path className="draw" d="M20 14 q12-2 24 0 q2 18 0 36 q-12 2-24 0 q-2-18 0-36Z"/><path className="accent draw" d="M27 11 h10 v7 H27Z"/><path className="draw thin" d="M26 27 h12 M26 34 h12 M26 41 h8"/><path className="accent draw" d="M24 27 l2 2 M24 34 l2 2"/></>,
diary:<><path className="draw" d="M18 14 q14-3 28 0 q2 18 0 36 q-14-3-28 0 q-2-18 0-36Z"/><path className="draw" d="M25 14 v36"/><path className="accent draw" d="M32 26 h8 M32 33 h8"/><path className="accent draw" d="M38 14 v10 l-4-3 l-4 3 V14"/></>,
prototype:<><path className="draw" d="M23 11 q9-2 18 0 q2 21 0 42 q-9 2-18 0 q-2-21 0-42Z"/><path className="draw thin" d="M28 18 h8"/><circle className="dot" cx="32" cy="47" r="2"/><path className="accent draw" d="M38 34 l10 4 l-5 2 l-2 6Z"/></>,
globe:<><circle className="draw" cx="32" cy="32" r="20"/><path className="draw thin" d="M13 29 q19 6 38 0 M14 40 q18-6 36 0 M32 12 q-9 20 0 40 M32 12 q10 20 0 40"/><circle className="dot" cx="43" cy="20" r="2.4"/></>,
language:<><path className="draw" d="M13 15 q13-2 25 0 q2 10 0 19 q-9 2-17 0 l-7 6 q1-4 0-7 q-3-9-1-18Z"/><path className="accent draw" d="M20 28 l5-9 l5 9 M22 24 h6"/><path className="draw" d="M34 34 q9-1 17 1 q1 8-1 15 q-8 1-14 0 l-5 4 q0-4-1-6"/></>,
check:<><circle className="draw" cx="32" cy="32" r="19"/><path className="accent draw" d="M21 33 l7 7 l15-16"/></>,
empty:<><path className="draw dashed" d="M16 28 q16-3 32 0 l-4 20 q-12 3-24 0Z"/><path className="draw" d="M16 28 l8-11 h16 l8 11 M16 28 h32"/><path className="accent draw" d="M32 43 c-5-4-7-7-6-10 q1-3 6 0 q5-3 6 0 q1 3-6 10Z"/></>,
}
export function Icon({name,size=56,blob=true,tone='milk',label}){
 return <span className={`acIcon ${tone}`} style={{width:size,height:size}} role={label?'img':undefined} aria-label={label} aria-hidden={label?undefined:true}>
  <svg viewBox="0 0 64 64" focusable="false">
   {blob&&<path className="blob" d="M32 5 q15-2 23 10 q7 12 2 25 q-4 14-17 18 q-14 5-25-3 q-12-8-11-22 q1-15 12-22 q7-5 16-6Z"/>}
   <g className="lines">{P[name]||P.check}</g>
  </svg></span>
}
export const iconNames=Object.keys(P)
