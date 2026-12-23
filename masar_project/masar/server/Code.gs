function handle(db,r,OWNER){db.sups=db.sups||[];db.students=db.students||[];db.tasks=db.tasks||[];
const rnd=p=>{let t;do{t=p+'-'+Math.random().toString(36).slice(2,8).toUpperCase()}while(db.sups.concat(db.students).some(x=>x.token===t));return t},fail=m=>({error:m}),a=r.action;
if(a==='join'||a==='sync'){let s=db.students.find(x=>x.token===r.token);if(!s)return fail('الرمز غير صحيح');if(s.device&&s.device!==r.device)return fail('هذا الرمز محجوز لطالبة وجهاز آخر');
 if(a==='join'){if(!r.name)return fail('اكتبي اسمك');if(!s.device){s.device=r.device;s.name=r.name;s.bound=Date.now()}}
 else{s.step=r.step;s.minutes=r.minutes;s.units=r.units;s.projects=r.projects||[];if(r.event)s.events=(s.events||[]).concat({e:r.event,at:Date.now()}).slice(-200)}
 s.last=Date.now();return{ok:1,name:s.name,tasks:db.tasks.filter(t=>t.sup===s.sup)}}
const owner=r.code===OWNER,me=owner?{id:'OWNER',perm:'full'}:db.sups.find(x=>x.token===r.code);if(!owner&&!me)return fail('رمز الدخول غير صحيح');
if(owner){if(a==='addSup'){if(!r.name)return fail('اكتبي اسم المشرف');db.sups.push({id:rnd('ID'),name:r.name,token:rnd('SP'),perm:r.perm||'full'})}
 let s=db.sups.find(x=>x.id===r.id);if(s&&a==='newCode')s.token=rnd('SP');if(s&&a==='perm')s.perm=r.perm==='view'?'view':'full';if(a==='delSup')db.sups=db.sups.filter(x=>x.id!==r.id);
}
if(/addStudent|delStudent|unbind|publish|delTask/.test(a)&&me.perm!=='full')return fail('صلاحيتك للمتابعة فقط');
const mine=db.students.find(x=>x.token===r.token&&x.sup===me.id);
if(a==='addStudent')db.students.push({token:rnd('ST'),sup:me.id,name:'',events:[],projects:[]});
if(a==='delStudent'&&mine)db.students=db.students.filter(x=>x!==mine);if(a==='unbind'&&mine)mine.device='';
if(a==='publish'){if(!r.title||!r.text)return fail('أكملي العنوان والنص');db.tasks.push({id:rnd('TK'),sup:me.id,title:r.title,text:r.text})}
if(a==='delTask')db.tasks=db.tasks.filter(t=>!(t.id===r.id&&t.sup===me.id));
return{ok:1,role:owner?'owner':'sup',sups:owner?db.sups.map(x=>Object.assign({count:db.students.filter(q=>q.sup===x.id).length},x)):[],name:me.name,perm:me.perm,students:db.students.filter(x=>x.sup===me.id),tasks:db.tasks.filter(t=>t.sup===me.id)}}
function doPost(e){var L=LockService.getScriptLock();L.waitLock(20000);try{var it=DriveApp.getFilesByName('masar-db.json'),f=it.hasNext()?it.next():DriveApp.createFile('masar-db.json','{}'),db=JSON.parse(f.getBlob().getDataAsString()),o=handle(db,JSON.parse(e.postData.contents),'masar2027');f.setContent(JSON.stringify(db));return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON)}finally{L.releaseLock()}}
