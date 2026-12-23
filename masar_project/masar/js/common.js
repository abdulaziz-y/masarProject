const $=s=>document.querySelector(s),J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{toast('تعذر الحفظ')}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
async function api(r){if(API_URL){try{return await(await fetch(API_URL,{method:'POST',body:JSON.stringify(r)})).json()}catch{return{error:'تعذر الاتصال بالخادم',offline:1}}}let db=J('masar_db',{}),o=handle(db,r,DEMO_OWNER);W('masar_db',db);return o}
function toast(m){let t=$('#toast');t.textContent=m;t.className='show';clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',2500)}
const P={home:'M3 11l9-8 9 8M5 10v10h14V10',book:'M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1zm0 0v14',plus:'M12 5v14M5 12h14',layers:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',chart:'M3 12h4l3-8 4 16 3-8h4',gear:'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3',compass:'M12 2a10 10 0 100 20 10 10 0 000-20zM16 8l-2 6-6 2 2-6z',menu:'M4 6h16M4 12h16M4 18h16'};
const ic=n=>`<svg viewBox="0 0 24 24" class="ic"><path d="${P[n]}"/></svg>`;
const btn=(t,a,c='',v='')=>`<button type="button" class="b ${c}" data-a="${a}" data-v="${esc(v)}">${t}</button>`;
function fit(){document.querySelectorAll('.fit').forEach(e=>{e.style.fontSize='';let z=parseFloat(getComputedStyle(e).fontSize);while(e.scrollHeight>e.clientHeight+1&&z>10)e.style.fontSize=--z+'px'})}
const car=(items,i=0)=>`<div class="car">${items.map((h,k)=>`<div class="sl ${k===i?'on':''}">${h}</div>`).join('')}</div><div class="dots">${items.map((_,k)=>btn(k+1,'dot',k===i?'on':'',k)).join('')}</div>`;
let slideAt=0;function go(i){let s=document.querySelectorAll('.sl');if(!s.length)return;slideAt=Math.max(0,Math.min(s.length-1,i));s.forEach((e,k)=>e.classList.toggle('on',k===slideAt));document.querySelectorAll('.dots .b').forEach((e,k)=>e.classList.toggle('on',k===slideAt));fit()}
let sx=null;addEventListener('touchstart',e=>sx=e.target.closest('.car')?e.touches[0].clientX:null,{passive:true});
addEventListener('touchend',e=>{if(sx===null)return;let d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(slideAt+(d>0?-1:1));sx=null});addEventListener('resize',fit);
