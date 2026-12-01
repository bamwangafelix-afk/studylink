const SUBJECT_CATEGORIES={
  programming:{en:'Programming Languages',fr:'Langages de programmation',items:['Python','JavaScript','TypeScript','Java','C++','C#','C','Rust','Go','Ruby','PHP','Swift','Kotlin','Dart','Scala','Perl','Lua','R','MATLAB','Julia','Assembly','Bash','PowerShell','Objective-C','Visual Basic','Solidity']},
  frameworks:{en:'Frameworks & Libraries',fr:'Frameworks et bibliothèques',items:['React','Vue','Angular','Node.js','Django','Laravel','Blazor','Spring Boot','Ruby on Rails','Express.js','Next.js','Flutter']},
  web:{en:'Web & Mobile',fr:'Web et mobile',items:['HTML/CSS','Web Development','Frontend Development','Backend Development','Full-Stack Development','Software Engineering','Mobile Development','Android Development','iOS Development','UI/UX Design','Game Development','Unity','Unreal Engine']},
  tools:{en:'Tools & DevOps',fr:'Outils et DevOps',items:['Git','Linux','Docker','Kubernetes','AWS','Cloud','Cloud Computing','DevOps','CI/CD','Selenium','Playwright','Firebase','Testing & QA']},
  data:{en:'Data, AI & Security',fr:'Données, IA et sécurité',items:['SQL','MySQL','PostgreSQL','MongoDB','Databases','Big Data','Data Engineering','Data Analytics','AI/ML','Machine Learning','Deep Learning','Natural Language Processing','Computer Vision','Data Science','Cybersecurity','Ethical Hacking','Network Security','Information Security','Digital Forensics','Cryptography','Networks','Blockchain']},
  computing:{en:'Computer Science',fr:'Informatique',items:['Computer Science','CS','Information Technology','Information Systems','Computer Engineering','Engineering','Algorithms','Data Structures','Object-Oriented Programming','Operating Systems','Distributed Systems','System Design','Software Testing','Microservices']},
  sciences:{en:'Sciences & Engineering',fr:'Sciences et ingénierie',items:['Math','Algebra','Calculus','Statistics','Physics','Chemistry','Biology','Mathematics','Environmental Science','Geology','Architecture','Mechanical Engineering','Chemical Engineering','Biomedical Engineering']},
  general:{en:'Academic & Professional',fr:'Études et professions',items:['English','French','Spanish','Arabic','Chinese','Portuguese','History','Economics','Law','Medicine','Nursing','Public Health','Pharmacy','Dentistry','Business','Business Administration','Accounting','Marketing','Human Resources','Psychology','Sociology','Political Science','Communication','Education','Art','Music','Geography','Philosophy']}
};
const SUBJECTS=[...new Set(Object.values(SUBJECT_CATEGORIES).flatMap(c=>c.items))];
const COUNTRIES=["Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan","Bahrain","Bangladesh","Belarus","Belgium","Belize","Benin","Bolivia","Bosnia","Botswana","Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Canada","Cape Verde","Chad","Chile","China","Colombia","Congo","Costa Rica","Croatia","Cuba","Cyprus","Czech Republic","Denmark","Djibouti","Dominican Republic","DR Congo","Ecuador","Egypt","El Salvador","Eritrea","Estonia","Ethiopia","Fiji","Finland","France","Gabon","Gambia","Georgia","Germany","Ghana","Greece","Guatemala","Guinea","Haiti","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy","Ivory Coast","Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kosovo","Kuwait","Kyrgyzstan","Laos","Latvia","Lebanon","Lesotho","Liberia","Libya","Lithuania","Luxembourg","Madagascar","Malawi","Malaysia","Maldives","Mali","Malta","Mauritania","Mauritius","Mexico","Moldova","Mongolia","Montenegro","Morocco","Mozambique","Myanmar","Namibia","Nepal","Netherlands","New Zealand","Nicaragua","Niger","Nigeria","North Korea","North Macedonia","Norway","Oman","Pakistan","Palestine","Panama","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia","Rwanda","Saudi Arabia","Senegal","Serbia","Sierra Leone","Singapore","Slovakia","Slovenia","Somalia","South Africa","South Korea","South Sudan","Spain","Sri Lanka","Sudan","Sweden","Switzerland","Syria","Taiwan","Tanzania","Thailand","Togo","Tunisia","Turkey","Turkmenistan","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay","Uzbekistan","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"];
const STICKERS=["😀","😁","😂","🤣","😃","😄","😅","😆","😍","🥰","😎","🤩","🥳","😭","😤","😡","🤬","😱","😰","🤔","🙄","😏","🥺","🥹","🫡","🤗","😇","🤓","😴","🤤","🙈","🙉","🙊","🐶","🐱","🐼","🦊","🦁","🐯","🐸","🐧","🐦","🦄","🐉","🦋","🌟","⭐","🔥","💯","🎉","🎊","🏆","💪","👏","🙌","🤜","🤛","✌️","🤞","💡","📚","✏️","🖊️","🎓","🏫","💻","📱","🤖","🚀","🛸","🌈","☀️","🌙","⚡","❄️","🌊","🍕","🍔","🍟","🍣","🍜","🧁","🍰","☕","🧋","🎮","🎵","🎸","🎤","🏀","⚽","🏆","🥇","❤️","🧡","💛","💚","💙","💜","🖤","🤍","💔","💝","💖","💫","✨","🌸","🌺","🌻","🌹"];
const FLAGS=["🇦🇫","🇦🇱","🇩🇿","🇦🇩","🇦🇴","🇦🇷","🇦🇲","🇦🇺","🇦🇹","🇦🇿","🇧🇭","🇧🇩","🇧🇾","🇧🇪","🇧🇿","🇧🇯","🇧🇴","🇧🇦","🇧🇼","🇧🇷","🇧🇳","🇧🇬","🇧🇫","🇧🇮","🇰🇭","🇨🇲","🇨🇦","🇨🇻","🇹🇩","🇨🇱","🇨🇳","🇨🇴","🇨🇬","🇨🇷","🇭🇷","🇨🇺","🇨🇾","🇨🇿","🇩🇰","🇩🇯","🇩🇴","🇨🇩","🇪🇨","🇪🇬","🇸🇻","🇪🇷","🇪🇪","🇪🇹","🇫🇯","🇫🇮","🇫🇷","🇬🇦","🇬🇲","🇬🇪","🇩🇪","🇬🇭","🇬🇷","🇬🇹","🇬🇳","🇭🇹","🇭🇳","🇭🇺","🇮🇸","🇮🇳","🇮🇩","🇮🇷","🇮🇶","🇮🇪","🇮🇱","🇮🇹","🇨🇮","🇯🇲","🇯🇵","🇯🇴","🇰🇿","🇰🇪","🇽🇰","🇰🇼","🇰🇬","🇱🇦","🇱🇻","🇱🇧","🇱🇸","🇱🇷","🇱🇾","🇱🇹","🇱🇺","🇲🇬","🇲🇼","🇲🇾","🇲🇻","🇲🇱","🇲🇹","🇲🇷","🇲🇺","🇲🇽","🇲🇩","🇲🇳","🇲🇪","🇲🇦","🇲🇿","🇲🇲","🇳🇦","🇳🇵","🇳🇱","🇳🇿","🇳🇮","🇳🇪","🇳🇬","🇰🇵","🇲🇰","🇳🇴","🇴🇲","🇵🇰","🇵🇸","🇵🇦","🇵🇾","🇵🇪","🇵🇭","🇵🇱","🇵🇹","🇶🇦","🇷🇴","🇷🇺","🇷🇼","🇸🇦","🇸🇳","🇷🇸","🇸🇱","🇸🇬","🇸🇰","🇸🇮","🇸🇴","🇿🇦","🇰🇷","🇸🇸","🇪🇸","🇱🇰","🇸🇩","🇸🇪","🇨🇭","🇸🇾","🇹🇼","🇹🇿","🇹🇭","🇹🇬","🇹🇳","🇹🇷","🇹🇲","🇺🇬","🇺🇦","🇦🇪","🇬🇧","🇺🇸","🇺🇾","🇺🇿","🇻🇪","🇻🇳","🇾🇪","🇿🇲","🇿🇼"];
const MIC_SVG_INNER='<rect x="16" y="2" width="16" height="26" rx="8"/><rect x="22" y="8" width="4" height="2.5" fill="#fff" opacity=".7" rx="1"/><rect x="22" y="13" width="4" height="2.5" fill="#fff" opacity=".7" rx="1"/><rect x="22" y="18" width="4" height="2.5" fill="#fff" opacity=".7" rx="1"/><path d="M8 24c0 8.837 7.163 16 16 16s16-7.163 16-16" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/><line x1="24" y1="40" x2="24" y2="46" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><line x1="14" y1="46" x2="34" y2="46" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>';
function setMicIcon(id){const ic=el(id);if(!ic)return;ic.setAttribute('viewBox','0 0 48 48');ic.setAttribute('width','26');ic.setAttribute('height','26');ic.innerHTML=MIC_SVG_INNER;}
function setSendIcon(id){const ic=el(id);if(!ic)return;ic.setAttribute('viewBox','0 0 24 24');ic.setAttribute('width','24');ic.setAttribute('height','24');ic.innerHTML='<path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>';}

// ── MOBILE OVERLAY BACK NAVIGATION ──
// Keep Android's hardware back button inside StudyLink while a full-screen
// overlay is open, instead of navigating away from the app shell.
let slModalOpen=false;
function pushModalState(){
  if(slModalOpen)return;
  slModalOpen=true;
  try{history.pushState({slModal:true},document.title);}catch(e){}
}
function consumeModalState(){
  if(!slModalOpen)return;
  slModalOpen=false;
  try{history.back();}catch(e){}
}
function closeTopModal(){
  if(el('statusView')?.style.display==='flex'){closeStatusView();return;}
  if(el('statusCreate')?.style.display==='flex'){closeStatusCreate();return;}
  if(el('studyInviteView')?.style.display==='flex'){closeStudyInvite();return;}
  if(el('groupSettingsView')?.style.display==='flex'){closeGroupSettings();return;}
  if(el('groupEditInfoView')?.style.display==='flex'){closeEditGroupInfo();return;}
  if(el('groupResourcesView')?.style.display==='flex'){closeGroupResources();return;}
  if(el('inviteMembersView')?.style.display==='flex'){closeInviteMembers();return;}
  if(el('groupManageView')?.style.display==='flex'){closeGroupManage();return;}
  if(el('profileView')?.style.display==='flex'){closeProfileView();return;}
  if(el('groupW')&&getComputedStyle(el('groupW')).display!=='none'){closeGroup();return;}
  if(el('chatW')&&getComputedStyle(el('chatW')).display!=='none'){closeChat();return;}
}
window.addEventListener('popstate',()=>{
  if(!slModalOpen)return;
  slModalOpen=false;
  closeTopModal();
});

// ── GLOBAL CRASH PREVENTION ──
window.addEventListener('unhandledrejection',e=>{
  console.warn('Unhandled promise rejection (caught):', e.reason);
  e.preventDefault(); // Prevents page crash/reload
});
window.addEventListener('error',e=>{
  console.warn('Global error caught:', e.message);
  // Don't crash on non-critical errors
  if(e.message&&(e.message.includes('ResizeObserver')||e.message.includes('Script error')))e.preventDefault();
});

firebase.initializeApp({apiKey:"AIzaSyBQXvheNG_6r5NYjwru_0l_EUsKYrT4w1g",authDomain:"studylink-e1803.firebaseapp.com",projectId:"studylink-e1803",storageBucket:"studylink-e1803.firebasestorage.app",messagingSenderId:"51988890739",appId:"1:51988890739:web:fa5b3486e7a32c3fe95606"});
const db=firebase.firestore(),auth=firebase.auth(),GP=new firebase.auth.GoogleAuthProvider();
// Long-polling is forced: on the networks StudyLink is used on, Firestore's automatic
// transport detection leaves real-time listeners stalled ("client is offline", late or
// missing messages). Forced long-polling was tested and delivers messages reliably.
// To go back to auto-detection for a test: localStorage.slAutoLP='1' then reload.
try{
  let autoLP=false;try{autoLP=localStorage.getItem('slAutoLP')==='1';}catch(e){}
  // Both flags are set explicitly: this SDK version enables auto-detection by default, and
  // Firestore refuses to combine it with forced long-polling ("cannot be used together").
  db.settings(autoLP
    ?{experimentalForceLongPolling:false,experimentalAutoDetectLongPolling:true,merge:true}
    :{experimentalForceLongPolling:true,experimentalAutoDetectLongPolling:false,merge:true});
}catch(e){
  console.warn('Firestore transport setting unavailable; using SDK defaults:',e?.message||e);
}
try{
  db.enablePersistence({synchronizeTabs:true}).catch(e=>console.warn('Firestore persistence unavailable:',e?.code||e));
}catch(e){console.warn('Firestore persistence setup unavailable:',e?.message||e);}
const voiceStorage=typeof firebase.storage==='function'?firebase.storage():null;
try{voiceStorage?.setMaxUploadRetryTime(20000);voiceStorage?.setMaxOperationRetryTime(15000);}catch(e){}

let CU=null,MP=null,myPho='';
// Keep locally sent messages visible until a Firestore snapshot confirms their IDs.
const VIC={"calendar": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M16 2v4M8 2v4M3 10h18\"/>", "users": "<path d=\"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M23 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>", "user": "<path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>", "crown": "<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\"/><path d=\"M5 21h14\"/>", "shield": "<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/>", "bell": "<path d=\"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9\"/><path d=\"M13.73 21a2 2 0 0 1-3.46 0\"/>", "bell-off": "<path d=\"M13.73 21a2 2 0 0 1-3.46 0\"/><path d=\"M18.63 13A17.89 17.89 0 0 1 18 8\"/><path d=\"M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14\"/><path d=\"M18 8a6 6 0 0 0-9.33-5\"/><path d=\"m2 2 20 20\"/>", "house": "<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V21h14V9.5\"/><path d=\"M10 21v-6h4v6\"/>", "lock": "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "book": "<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20\"/><path d=\"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M2 12h20\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/>", "landmark": "<path d=\"M3 22h18\"/><path d=\"M6 18v-7M10 18v-7M14 18v-7M18 18v-7\"/><path d=\"M12 2 20 7H4z\"/>", "cap": "<path d=\"M22 10 12 5 2 10l10 5 10-5z\"/><path d=\"M6 12v5c3 3 9 3 12 0v-5\"/>", "pin": "<path d=\"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "handshake": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"/><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"/><path d=\"m21 3 1 11h-2\"/><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"/><path d=\"M3 4h8\"/>", "chat": "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>", "folder": "<path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>", "file": "<path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><path d=\"M14 2v6h6\"/><path d=\"M8 13h8M8 17h8\"/>", "paperclip": "<path d=\"m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48\"/>"};
function ic(n,size,color){
  const s=size||'1.15em';
  return '<svg class="vic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="width:'+s+';height:'+s+(color?';color:'+color:'')+'">'+(VIC[n]||'')+'</svg>';
}
let pendingPrivateMessages={};
let selTags=[],ftab='all',dark=false,favs=new Set();
let curChat=null,chatUnsub=null,chatReadHeartbeat=null,curChatReadAt={},curGrp=null,grpUnsub=null,grpPresenceUnsub=null,allUsers=[];
let myPendingJoinGroupIds=new Set();
let curProfileUid=null;
let myStudyInviteMap={};
let studyInviteSources={sent:[],receivedAccepted:[]},studyInviteUnsubs=[],studyInviteListenerUid=null;
function rebuildStudyInviteMap(){
  const map={},seen=new Set();
  [...studyInviteSources.sent,...studyInviteSources.receivedAccepted].forEach(inv=>{
    if(!inv?.id||seen.has(inv.id))return;
    seen.add(inv.id);
    const otherUid=inv.fromUid===CU?.uid?inv.toUid:inv.fromUid;
    if(!otherUid)return;
    (map[otherUid]||(map[otherUid]=[])).push({
      state:inv.status||'pending',course:inv.course||'',inviteId:inv.id,createdAt:inv.createdAt||null
    });
  });
  myStudyInviteMap=map;
  refreshInviteButtons();
}
function setupStudyInviteState(){
  if(!CU?.uid)return;
  if(studyInviteListenerUid===CU.uid&&studyInviteUnsubs.length)return;
  studyInviteUnsubs.forEach(unsub=>{try{unsub();}catch(e){}});
  studyInviteUnsubs=[];
  studyInviteListenerUid=CU.uid;
  studyInviteSources={sent:[],receivedAccepted:[]};
  myStudyInviteMap={};
  studyInviteUnsubs.push(db.collection('studyInvites').where('fromUid','==',CU.uid).onSnapshot(sn=>{
    studyInviteSources.sent=sn.docs.map(d=>({id:d.id,...d.data()}));
    rebuildStudyInviteMap();
  },e=>console.warn('studyInvite sent listener:',e?.code||e)));
  studyInviteUnsubs.push(db.collection('studyInvites').where('toUid','==',CU.uid).where('status','==','accepted').onSnapshot(sn=>{
    studyInviteSources.receivedAccepted=sn.docs.map(d=>({id:d.id,...d.data()}));
    rebuildStudyInviteMap();
  },e=>console.warn('studyInvite received listener:',e?.code||e)));
}
function inviteBtnState(uid){
  const records=myStudyInviteMap[uid]||[];
  if(records.some(inv=>inv.state==='accepted'))return'message';
  if(records.some(inv=>inv.state==='pending'))return'sent';
  return'invite';
}
function inviteBtnHtml(uid,name){
  const st=inviteBtnState(uid);
  const records=myStudyInviteMap[uid]||[];
  const pending=[...new Set(records.filter(inv=>inv.state==='pending').map(inv=>inv.course).filter(Boolean))];
  const more=`<button class="btn inv" style="flex:1;min-width:0;width:auto;margin-top:0;" onclick="openStudyInvite('${uid}','${e2(name||'')}')">${t('invite_another_course')}</button>`;
  if(st==='message')return`<div style="display:flex;gap:6px;margin-top:6px;"><button class="btn" style="flex:1;min-width:0;width:auto;margin-top:0;" onclick="openChat('${e2(name||'')}','${uid}')">${ic('chat')} ${t('home_message')}</button>${more}</div>`;
  if(st==='sent')return`<div style="display:flex;gap:6px;margin-top:6px;"><button class="btn inv" style="flex:1;min-width:0;width:auto;margin-top:0;opacity:.6;" disabled>⏳ ${t('invite_sent_btn')}${pending.length?` — ${pending.map(esc).join(', ')}`:''}</button>${more}</div>`;
  return`<button class="btn inv" onclick="openStudyInvite('${uid}','${e2(name||'')}')">${ic('handshake')} ${t('invite_to_study')}</button>`;
}
function refreshInviteButtons(){
  if(el('Pfind')?.style.display!=='none'&&findTop==='students')renderFind(el('findQ')?.value||'');
  if(el('profileView')?.style.display==='flex'&&curProfileUid)updateProfileInviteBtn(curProfileUid);
}
function updateProfileInviteBtn(uid){
  const invBtn=el('pvInviteBtn');
  if(!invBtn)return;
  const moreBtn=el('pvInviteMoreBtn');
  const st=inviteBtnState(uid);
  if(st==='message'){
    invBtn.style.display='none';
    if(moreBtn){moreBtn.style.display='block';moreBtn.textContent=t('invite_another_course');moreBtn.onclick=()=>openStudyInvite(uid,allUsers.find(u=>u.uid===uid)?.name||'');}
    return;
  }
  invBtn.style.display='block';invBtn.className='btn inv';
  if(st==='sent'){
    const pending=[...new Set((myStudyInviteMap[uid]||[]).filter(inv=>inv.state==='pending').map(inv=>inv.course).filter(Boolean))];
    invBtn.textContent=`${t('invite_sent_btn')}${pending.length?` — ${pending.map(esc).join(', ')}`:''}`;
    invBtn.disabled=true;invBtn.onclick=null;
    if(moreBtn){moreBtn.style.display='block';moreBtn.textContent=t('invite_another_course');moreBtn.onclick=()=>openStudyInvite(uid,allUsers.find(u=>u.uid===uid)?.name||'');}
  }else{
    invBtn.textContent=t('invite_to_study');invBtn.disabled=false;invBtn.onclick=()=>openStudyInvite(uid,allUsers.find(u=>u.uid===uid)?.name||'');
    if(moreBtn)moreBtn.style.display='none';
  }
}

// ── STATUSES ──
const STATUS_TTL_MS=24*60*60*1000;
const STATUS_VIEW_MS=6000;
const CATS={
  dispo:{emoji:'🟢',label:'Disponible'},
  revision:{emoji:'📚',label:'En révision'},
  aide:{emoji:'🙋',label:"Besoin d'aide"},
  givehelp:{emoji:'🧑‍🏫',label:"Apporter de l'aide"},
  session:{emoji:'🎯',label:'Session en cours'},
  pause:{emoji:'☕',label:'Pause'},
  objectif:{emoji:'✅',label:'Objectif atteint'}
};
const STATUS_THEME_KEYS=['photo','text',...Object.keys(CATS)];
function statusThemeFor(category,photo,message){
  if(photo&&!category&&!message)return 'photo';
  return category&&STATUS_THEME_KEYS.includes(category)?category:'text';
}
function applyStatusTheme(root,theme){
  if(!root)return;
  STATUS_THEME_KEYS.forEach(key=>root.classList.remove('status-theme-'+key));
  const next=STATUS_THEME_KEYS.includes(theme)?theme:'text';
  root.classList.add('status-theme-'+next);
  root.dataset.statusTheme=next;
  if(root.id==='statusCreate'||root.id==='statusView')updateStatusCompanionTheme(next);
}
function updateStatusCreateTheme(){
  const msg=el('stMsg')?.value?.trim()||'';
  applyStatusTheme(el('statusCreate'),statusThemeFor(selStatusCat,statusPhotoUrl,msg));
  updateStatusCompanionTheme(statusThemeFor(selStatusCat,statusPhotoUrl,msg));
}
const STATUS_COMPANION_LABELS={photo:'Photo uniquement',text:'Message',dispo:'Disponible',revision:'Révision',aide:"Besoin d'aide",session:'Session en cours',pause:'Pause',objectif:'Objectif atteint'};
function updateStatusCompanionTheme(theme){
  const next=STATUS_THEME_KEYS.includes(theme)?theme:'text';
  ['stColorCompanion'].forEach(id=>{
    const bar=el(id);if(!bar)return;
    bar.dataset.statusTheme=next;
    const label=bar.querySelector('[data-companion-label]')||bar.querySelector('#stCompanionLabel');
    const dot=bar.querySelector('[data-companion-dot]')||bar.querySelector('#stCompanionDot');
    if(label)label.textContent=STATUS_COMPANION_LABELS[next]||'Message';
    if(dot)dot.style.background='var(--status-accent)';
  });
}
function syncStatusCompanionViewport(){
  const vv=window.visualViewport;
  const offset=vv?Math.max(0,window.innerHeight-vv.height-vv.offsetTop):0;
  document.documentElement.style.setProperty('--status-keyboard-offset',Math.round(offset)+'px');
}
function showStatusCompanion(id){
  const bar=el(id);if(!bar)return;
  syncStatusCompanionViewport();
  bar.classList.add('is-visible');
}
function showStatusColorCompanion(){showStatusCompanion('stColorCompanion');updateStatusCompanionTheme(statusThemeFor(selStatusCat,statusPhotoUrl,v('stMsg')));}
function scheduleStatusCompanionHide(id){
  setTimeout(()=>{
    const active=document.activeElement;if(active?.id==='stMsg')return;
    el(id)?.classList.remove('is-visible');
  },180);
}
function insertStatusText(inputId,text){
  const input=el(inputId);if(!input)return;
  const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;
  input.value=input.value.slice(0,start)+text+input.value.slice(end);
  input.selectionStart=input.selectionEnd=start+text.length;
  input.dispatchEvent(new Event('input',{bubbles:true}));input.focus();
}
function insertStatusCompanionEmoji(emoji){insertStatusText('stMsg',emoji);showStatusColorCompanion();}
let selStatusCat=null,selStatusSubject=null,statusPhotoUrl=null,statusUploading=false,selStatusGroup=null,forwardedFromDraft=null;
let statusAutoCloseTimer=null;
let statusRemainingMs=STATUS_VIEW_MS;
let fType=null,fDest='p';
let mr=null,isRec=false,vCh=[],vSec=0,vInt=null,vSending=false,vFinalizing=false,vStartAt=0;
let gVStartAt=0;
let gmr=null,gIsRec=false,gvCh=[],gvSec=0,gvInt=null,gVoiceSending=false,gVFinalizing=false;
let stmr=null,stIsRec=false,stvCh=[],stvSec=0,stvInt=null,stVoiceSending=false,stVFinalizing=false,stVStartAt=0,recStatusUid=null;
let voiceWakeLock=null;
// Voice recording uses pointer gestures so touch, mouse, and stylus share one reliable path.
// Hold the mic to record, swipe upward to lock, release to keep recording, then tap to send.
let voiceTouchSuppressUntil=0;
let voicePlayer=null,voicePlayerId=null,voicePlayerToken=0,notifUnsub=null,msgBUnsub=null;
let signOutInProgress=false,disconnectBound=false;
const waveTimers=Object.create(null);
let replyMsg=null,curEId=null,curED=null,typDebounce=null,gTypDebounce=null;
let recChatId=null,recGroupId=null;

function presenceRef(kind,id){return kind==='group'?db.collection('groups').doc(id):db.collection('chats').doc(id);}
function setPresenceState(kind,id,state,active){
  if(!CU||!id||!state)return Promise.resolve();
  const stamp=firebase.firestore.FieldValue.serverTimestamp();
  const upd={};
  upd[`presence.${CU.uid}.${state}`]=!!active;
  upd[`presence.${CU.uid}.updatedAt`]=stamp;
  const writes=[presenceRef(kind,id).update(upd)];
  // Private chats also mirror the sender's state on the sender-owned user
  // document. update() is intentional: unlike set({merge:true}) in the old
  // release, it treats dotted keys as Firestore field paths.
  if(kind==='private'){
    const mirror={};
    mirror[`presenceChats.${id}.${state}`]=!!active;
    mirror[`presenceChats.${id}.updatedAt`]=stamp;
    writes.push(db.collection('users').doc(CU.uid).update(mirror));
  }
  return Promise.all(writes).catch(e=>console.warn('Presence update failed:',e?.message||e));
}
function clearPresenceState(kind,id){
  if(!CU||!id)return Promise.resolve();
  const stamp=firebase.firestore.FieldValue.serverTimestamp();
  const upd={};
  upd[`presence.${CU.uid}.typing`]=false;
  upd[`presence.${CU.uid}.recording`]=false;
  upd[`presence.${CU.uid}.updatedAt`]=stamp;
  const writes=[presenceRef(kind,id).update(upd)];
  if(kind==='private'){
    const mirror={};
    mirror[`presenceChats.${id}.typing`]=false;
    mirror[`presenceChats.${id}.recording`]=false;
    mirror[`presenceChats.${id}.updatedAt`]=stamp;
    writes.push(db.collection('users').doc(CU.uid).update(mirror));
  }
  return Promise.all(writes).catch(e=>console.warn('Presence cleanup failed:',e?.message||e));
}
function presenceFor(data,uid){
  const p=data?.presence?.[uid]||{};
  const updated=messageMillis(p.updatedAt);
  const fresh=updated>0&&Date.now()-updated<7000;
  return {typing:fresh&&p.typing===true,recording:fresh&&p.recording===true};
}
function privatePresenceText(name,data,uid){
  const p=presenceFor(data,uid);
  const who=name?name+' ':'';
  if(p.recording)return who+t('pres_rec1');
  if(p.typing)return who+t('pres_typ1');
  return '';
}
function groupPresenceText(data){
  const entries=Object.entries(data?.presence||{}).filter(([uid,p])=>uid!==CU?.uid&&(p?.recording===true||p?.typing===true));
  if(!entries.length)return '';
  const recording=entries.filter(([,p])=>p.recording===true);
  const typing=recording.length?[]:entries.filter(([,p])=>p.typing===true);
  const active=recording.length?recording:typing;
  const names=active.map(([uid])=>allUsers.find(u=>u.uid===uid)?.name||t('pres_someone'));
  const v1=recording.length?t('pres_rec1'):t('pres_typ1'),vN=recording.length?t('pres_recN'):t('pres_typN');
  if(names.length===1)return names[0]+' '+v1;
  if(names.length===2)return names[0]+' '+t('pres_and')+' '+names[1]+' '+vN;
  return names[0]+' '+t('pres_and')+' '+(names.length-1)+' '+t('pres_others')+' '+vN;
}
function updateChatSub(){
  const sub=el('chatSub');if(!sub||!curChat)return;
  const typing=window._chatTypingText||'';
  if(typing){sub.textContent=typing;sub.className='chat-sub typing';return;}
  const o=window._chatOther||{};
  const s=getStatusInfo(o.status,o.lastSeen);
  const on=s.cls==='online';
  sub.textContent=on?(t('hdr_online')||'Online'):(o.lastSeen?fmtLastSeen(o.lastSeen):(t('hdr_offline')||'Offline'));
  sub.className='chat-sub '+(on?'on':'off');
}
function renderPrivatePresence(data){
  if(!curChat)return;
  window._chatTypingText=privatePresenceText('',data,curChat.uid).trim();
  updateChatSub();
}
if(!window._chatSubTimer)window._chatSubTimer=setInterval(()=>{if(curChat)updateChatSub();},15000);
function groupSubText(data){
  if(!data)return '';
  const members=data.members||[];
  const online=members.filter(uid=>{const u=allUsers.find(x=>x.uid===uid);return u&&getStatusInfo(u.status,u.lastSeen).cls==='online';}).length;
  return online+' '+String(t('hdr_online')||'online').toLowerCase();
}
function renderGroupPresence(data){
  const m=el('grpM');if(!m)return;
  if(data)window._grpData=data;
  const text=groupPresenceText(window._grpData);
  m.textContent=text||groupSubText(window._grpData);
  m.style.fontStyle=text?'italic':'';
  m.style.color='#fff';m.style.opacity='1';
}
if(!window._grpSubTimer)window._grpSubTimer=setInterval(()=>{if(curGrp)renderGroupPresence();},15000);
async function loadFavs(){
  if(!CU)return;
  try{
    const sn=await db.collection('users').doc(CU.uid).get();
    const data=sn.exists?sn.data():null;
    favs=new Set(data?.favs||[]);
  }catch(e){favs=new Set();}
}
async function saveFavs(){
  if(!CU)return;
  try{await db.collection('users').doc(CU.uid).update({favs:[...favs]});}catch(e){}
}

// ── AUTO PRESENCE ──
let _presencePending=0,_presenceLast='',_presenceOfflineTimer=null;
async function setPresence(status){
  if(!CU)return;
  const changed=MP?.status!==status;
  MP={...(MP||{}),status};
  const me=allUsers.find(u=>u.uid===CU.uid);
  if(me){me.status=status;me.lastSeen=null;}
  // Only repaint lists when the status really changed: a heartbeat must not rebuild the feed.
  if(changed){
    if(el('Phome')?.style.display!=='none'&&cachedPosts.length)renderHome(cachedPosts,_feedShown);
    if(el('Pmsgs')?.style.display!=='none'&&typeof renderInbox==='function')renderInbox(el('inboxQ')?.value||'');
  }
  // Firestore keeps writes to one document in order, so no manual queue is needed.
  // The old queue waited for the server to acknowledge every write: on a stalled
  // connection that wait never ended and presence stopped updating for good.
  if(_presencePending>=3&&status===_presenceLast)return; // do not pile heartbeats up while offline
  _presenceLast=status;
  _presencePending++;
  const upd={status,lastSeen:firebase.firestore.FieldValue.serverTimestamp()};
  const write=db.collection('users').doc(CU.uid).update(upd)
    .catch(e=>console.warn('presence update:',e?.message||e))
    .finally(()=>{_presencePending=Math.max(0,_presencePending-1);});
  // Callers (logout, account deletion) may wait, but never longer than 4 s.
  await Promise.race([write,new Promise(r=>setTimeout(r,4000))]);
}
function setupPresence(){
  if(window._presenceReady)return;window._presenceReady=true;
  setPresence('Online');
  // Heartbeat refreshes status + lastSeen so other users can tell a live session
  // from one that closed without a chance to write "Offline".
  setInterval(()=>{if(CU&&navigator.onLine!==false)setPresence('Online');},25000);
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible'){
      clearTimeout(_presenceOfflineTimer);_presenceOfflineTimer=null;
      setPresence('Online');
    }else{
      // Do not flip to Offline for a short app switch / notification shade.
      // A computer tab in the background is still connected; only phones leave when the app is hidden.
      clearTimeout(_presenceOfflineTimer);
      if(('ontouchstart' in window)||(navigator.maxTouchPoints>0))_presenceOfflineTimer=setTimeout(()=>{if(document.visibilityState==='hidden')setPresence('Offline');},45000);
    }
    if(document.visibilityState==='visible'&&(isRec||gIsRec||stIsRec))void keepVoiceScreenOn();
  });
  window.addEventListener('pagehide',e=>{if(CU&&!e.persisted)setPresence('Offline');});
  window.addEventListener('pageshow',()=>{setPresence('Online');});
  window.addEventListener('online',()=>setPresence('Online'));
  window.addEventListener('focus',()=>{clearTimeout(_presenceOfflineTimer);setPresence('Online');});
}

// Breadcrumbs for the "app closes while recording" bug: the last step reached is stored, and the
// next launch tells where the previous session ended.
function voiceTrace(step){try{localStorage.setItem('slVoiceTrace',JSON.stringify({step,t:Date.now()}));}catch(e){}}
function voiceTraceClear(){try{localStorage.removeItem('slVoiceTrace');}catch(e){}}
window.addEventListener('load',()=>setTimeout(()=>{
  try{
    const tr=JSON.parse(localStorage.getItem('slVoiceTrace')||'null');
    localStorage.removeItem('slVoiceTrace');
    if(tr&&Date.now()-tr.t<180000)showToast(aT('⚠️ The app closed during recording (step: '+tr.step+')','⚠️ L’app s’est fermée pendant l’enregistrement (étape : '+tr.step+')'));
  }catch(e){}
},2500));
async function keepVoiceScreenOn(){
  // Do not request a screen wake lock on mobile PWAs: some Android WebViews
  // terminate the page or suspend the MediaRecorder when the lock is released.
  // The recorder works safely without it and the page lifecycle handles cleanup.
  return;
}
async function releaseVoiceScreen(){
  if(isRec||gIsRec||stIsRec)return;
  const lock=voiceWakeLock;voiceWakeLock=null;
  try{await lock?.release?.();}catch(e){}
}
function resetRecorderUi(kind){
  const group=kind==='group';
  const button=el(group?'gSendB':'sendB');
  const icon=group?'gSendIcon':'sendIcon';
  const bar=el(group?'gvbar':'vbar');
  const timer=el(group?'gvTimer':'vTimer');
  const recIndicator=el('gRecIndicator');
  if(group){gIsRec=false;gVStartAt=0;clearInterval(gvInt);gvInt=null;stopWave('gvWave');gVoiceSending=false;gVFinalizing=false;}
  else{isRec=false;vStartAt=0;clearInterval(vInt);vInt=null;stopWave('vWave');vSending=false;vFinalizing=false;}
  try{(group?gmr:mr)?.stream?.getTracks?.().forEach(track=>track.stop());}catch(e){}
  if(group)gmr=null;else mr=null;
  // Clear the exact document that owns the recorder, even if the user navigated
  // away from the conversation before Android ended the microphone track.
  if(group&&CU&&recGroupId)void setPresenceState('group',recGroupId,'recording',false);
  if(!group&&CU&&recChatId)void setPresenceState('private',recChatId,'recording',false);
  if(group)recGroupId=null;else recChatId=null;
  button?.classList.remove('voice-pending','rec','voice-locked');
  if(button){button.dataset.voiceLocked='0';button.style.setProperty('--voice-drag-y','0px');button.style.background=group?'#e67e22':'var(--btnB)';}
  setMicIcon(icon);
  if(bar)bar.style.display='none';
  if(timer)timer.textContent='0:00';
  recIndicator?.classList.remove('recPulse');
}
function bindRecorderSafety(stream,kind){
  const track=stream?.getAudioTracks?.()[0];
  if(track)track.addEventListener('ended',()=>{
    const active=kind==='group'?gIsRec:isRec;
    if(!active)return;
    console.warn(kind+' voice track ended unexpectedly');
    resetRecorderUi(kind);
    showToast('🎙️ Android a interrompu le microphone. Vérifiez Chrome puis réessayez.');
  },{once:true});
  return track;
}
async function getVoiceStream(){
  let permission='prompt';
  try{
    const status=await navigator.permissions?.query?.({name:'microphone'});
    permission=status?.state||'prompt';
  }catch(e){}
  if(permission==='denied'){
    const err=new Error('Microphone permission denied');err.name='MicPermissionDenied';throw err;
  }
  return navigator.mediaDevices.getUserMedia({audio:true});
}

// ── CLOUDINARY ──
// Public Cloudinary configuration for the unsigned StudyLink upload preset.
// These values match the user's Cloudinary dashboard.
const CLOUD='dmhbui3wf';
const PRESET='StudyLink';
async function uploadCloud(file,type,silent=false){
  uploadCloud.lastError='';
  if(type==='image'){
    try{file=await compressImg(file);}catch(e){}
  }
  // Audio is accepted by Cloudinary through auto/upload and video/upload.
  // Try auto first, then video, with one retry for transient mobile failures.
  const endpoints=type==='video'
    ? ['video','auto']
    : (type==='audio'||type==='voice')
      ? ['auto','video']
      : type==='doc'
        ? ['raw','auto']
        : ['image','auto'];
  let lastError='Upload failed';
  // Keep a mobile upload from leaving the bubble pending indefinitely.
  // Each request gets up to 15 seconds, with a 45-second total ceiling across fallbacks.
  // Big files need more than a fixed 15 s: allow roughly 15 KB/s, between 30 s and 10 min per request.
  const perRequest=Math.max(30000,Math.min(600000,Math.ceil((file?.size||0)/15000)*1000));
  const deadline=Date.now()+perRequest*2.5;
  for(const resourceType of endpoints){
    if(Date.now()>=deadline)break;
    for(let attempt=0;attempt<2;attempt++){
      const remaining=deadline-Date.now();
      if(remaining<=0)break;
      const fd=new FormData();fd.append('file',file);fd.append('upload_preset',PRESET);
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),Math.min(perRequest,remaining));
      try{
        const r=await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/${resourceType}/upload`,{method:'POST',body:fd,signal:controller.signal});
        const raw=await r.text();
        let d={};try{d=raw?JSON.parse(raw):{};}catch(e){}
        if(r.ok&&d.secure_url)return d.secure_url;
        lastError=d.error?.message||`HTTP ${r.status} from Cloudinary`;
        // Configuration and validation errors will not improve by retrying the same endpoint.
        if(r.status>=400&&r.status<500&&r.status!==408&&r.status!==429)break;
      }catch(e){
        lastError=e.name==='AbortError'?'Cloudinary upload timed out':(e.message||'Network error');
      }finally{clearTimeout(timer);}
      if(attempt===0&&Date.now()<deadline)await new Promise(resolve=>setTimeout(resolve,700));
    }
  }
  uploadCloud.lastError=lastError;
  console.error('Cloudinary upload error:',lastError);
  if(type!=='audio'&&type!=='voice'&&!silent)showToast('❌ Upload failed: '+lastError);
  return null;
}
function voiceFileFromChunks(chunks){
  const rawMime=chunks.find(c=>c?.type)?.type||'audio/webm';
  const mime=rawMime.split(';')[0]||'audio/webm';
  const ext=mime.includes('mp4')||mime.includes('m4a')?'m4a':mime.includes('ogg')?'ogg':mime.includes('wav')?'wav':'webm';
  return new File([new Blob(chunks,{type:rawMime})],`voice.${ext}`,{type:rawMime});
}
async function uploadVoiceToFirebase(file){
  if(!voiceStorage||!CU||!file)return null;
  const ext=(file.name||'voice.webm').split('.').pop()||'webm';
  const key=`voice/${CU.uid}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const ref=voiceStorage.ref().child(key);
  const task=ref.put(file,{contentType:file.type||'audio/webm'});
  await new Promise((resolve,reject)=>{
    let done=false;
    const timer=setTimeout(()=>{if(!done){done=true;reject(new Error('Firebase Storage upload timed out'));}},30000);
    task.on(firebase.storage.TaskEvent.STATE_CHANGED,()=>{},err=>{
      if(done)return;done=true;clearTimeout(timer);reject(err);
    },()=>{
      if(done)return;done=true;clearTimeout(timer);resolve();
    });
  });
  return ref.getDownloadURL();
}
async function uploadToFirebaseStorage(file,folder){
  uploadToFirebaseStorage.lastError='';
  if(!voiceStorage||!CU||!file){uploadToFirebaseStorage.lastError='Firebase Storage is not available';return null;}
  try{
    const ext=(file.name||'media.bin').split('.').pop()||'bin';
    const key=`${folder}/${CU.uid}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const ref=voiceStorage.ref().child(key);
    const task=ref.put(file,{contentType:file.type||'application/octet-stream'});
    await new Promise((resolve,reject)=>task.on(firebase.storage.TaskEvent.STATE_CHANGED,()=>{},reject,resolve));
    return {url:await ref.getDownloadURL(),storage:'firebase-storage'};
  }catch(e){uploadToFirebaseStorage.lastError=e?.message||'Firebase Storage upload failed';return null;}
}
async function uploadDocument(file){
  // Long documents bypass Cloudinary because the unsigned preset is limited to 10 MB.
  return uploadToFirebaseStorage(file,'documents');
}
function readVoiceAsDataUrl(file,maxBytes=300000){
  return new Promise(resolve=>{
    if(!file||file.size>maxBytes||typeof FileReader==='undefined'){resolve(null);return;}
    const reader=new FileReader();
    reader.onload=()=>resolve(typeof reader.result==='string'?reader.result:null);
    reader.onerror=()=>resolve(null);
    reader.readAsDataURL(file);
  });
}
function compressImg(file){
  return new Promise(res=>{
    const img=new Image(),url=URL.createObjectURL(file);
    img.onload=()=>{
      // Max 1000px, quality 0.7 — keeps files well under 2MB
      const c=document.createElement('canvas');let w=img.width,h=img.height,mx=1000;
      if(w>mx||h>mx){if(w>h){h=Math.round(h*mx/w);w=mx;}else{w=Math.round(w*mx/h);h=mx;}}
      c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);
      c.toBlob(b=>res(new File([b],file.name,{type:'image/jpeg'})),'image/jpeg',0.7);URL.revokeObjectURL(url);
    };
    img.onerror=()=>{URL.revokeObjectURL(url);res(file);};
    img.src=url;
  });
}

// ── AUTH ──
function cleanupAuthListeners(){
  [notifUnsub,msgBUnsub,chatUnsub,grpUnsub,grpPresenceUnsub,myGroupMembershipUnsub,window._typingUnsub,window._statusUnsub].forEach(fn=>{try{if(typeof fn==='function')fn();}catch(e){}});
  if(typeof inboxUnsub==='function')try{inboxUnsub();}catch(e){}
  if(typeof inboxChatsUnsub==='function')try{inboxChatsUnsub();}catch(e){}
  notifUnsub=null;msgBUnsub=null;chatUnsub=null;grpUnsub=null;grpPresenceUnsub=null;myGroupMembershipUnsub=null;
  window._typingUnsub=null;window._statusUnsub=null;
  if(typeof inboxUnsub==='function')inboxUnsub=null;
  if(typeof inboxChatsUnsub==='function')inboxChatsUnsub=null;
  if(typeof _cachedInboxDocs!=='undefined')_cachedInboxDocs=null;
}
function resetLoggedOutUi(){
  if(CU?.uid&&curChat)void clearPresenceState('private',getCID(CU.uid,curChat.uid));
  if(CU?.uid&&curGrp)void clearPresenceState('group',curGrp.id);
  signOutInProgress=false;
  cleanupAuthListeners();
  CU=null;MP=null;
  try{stopGroupInbox();}catch(e){}
  el('auth').style.display='flex';
  el('ov').style.display='none';
  setDataRefresh(false);
  showLogin();
  const button=el('disconnectBtn');
  if(button){button.disabled=false;button.removeAttribute('aria-busy');button.textContent='Disconnect';}
}
// Show spinner only until Firebase answers; never let a slow mobile request block the app forever.
el('ov').style.display='flex';
let authStateResolved=false;
const authFallbackTimer=setTimeout(()=>{
  if(!CU&&!auth.currentUser){
    console.warn('Auth state timeout; showing login fallback.');
    resetLoggedOutUi();
  }
},10000);
auth.onAuthStateChanged(async u=>{
  authStateResolved=true;
  clearTimeout(authFallbackTimer);
  if(u){
    CU=u;
    // Reveal the shell immediately. Profile, inbox, and user-list hydration continue in the background.
    el('auth').style.display='none';
    el('ov').style.display='none';
    setDataRefresh(false);
    tab('home');
    const sn=await db.collection('users').doc(u.uid).get().catch(()=>null);
    const data=sn?.exists?sn.data():null;
    if(data&&!data.country&&el('step2F').style.display!=='flex'){
      el('ov').style.display='none';
      el('auth').style.display='flex';
      showStep2();
      return;
    }
    // Hydrate the current profile from the first auth document immediately.
    // The previous sequential loadPro/loadFavs reads delayed all realtime
    // listeners after a refresh on slow mobile connections.
    if(data){
      MP=data;myPho=MP.photo||'';
      el('topN').textContent=MP.name||'';
      if(MP.name){updatePC();el('pcardEl').style.display='flex';el('EF').style.display='none';}
    }
    void loadPro().catch(e=>console.log('loadPro error:',e));
    void loadFavs().catch(()=>{});
    // Start the visible account/feed experience before the optional chat migration.
    // Slow mobile Firestore responses must not leave Home looking empty.
    try{setupPresence();}catch(e){}
    try{listenPosts();}catch(e){}
    try{listenMyGroupMemberships();}catch(e){}
    try{listenUsers();}catch(e){}
    try{listenMyGroups();}catch(e){}
    try{void refreshStatusesFromServer(true);}catch(e){}
    try{setupNotifL();}catch(e){}
    try{setupStudyInviteState();}catch(e){}
    try{setupInbox();}catch(e){showToast('❌ setupInbox failed: '+e.message);}
    try{handleJoinGroupDeepLink();}catch(e){}
    // Migrate existing chats to chatIds array — only runs once ever (when migrated flag not set)
    try{
      const userSnap=await db.collection('users').doc(u.uid).get();
      const ud=userSnap.data()||{};
      if(!ud.chatIdsMigrated&&!ud.chatIds?.length){
        const allChats=await db.collection('chats').where('participants','array-contains',u.uid).get();
        const myChatIds=allChats.docs.map(d=>d.id);
        await db.collection('users').doc(u.uid).update({chatIds:myChatIds,chatIdsMigrated:true});
      }else if(!ud.chatIdsMigrated){
        db.collection('users').doc(u.uid).update({chatIdsMigrated:true}).catch(()=>{});
      }
    }catch(e){console.log('migrate chatIds:',e);}
  }else{
    // Firebase can call this branch after a successful sign-out and later after a new login.
    // Always release the click guard so Disconnect works on every session, not only the first one.
    resetLoggedOutUi();
  }
});

function showLogin(){el('auth')?.classList.remove('auth-compact');['loginF','regF','resetF','step2F'].forEach(id=>el(id).style.display='none');el('loginF').style.display='flex';el('lErr').textContent='';}
function showReg(){el('auth')?.classList.remove('auth-compact');['loginF','regF','resetF','step2F'].forEach(id=>el(id).style.display='none');el('regF').style.display='flex';el('rErr').textContent='';}
function showReset(){el('auth')?.classList.remove('auth-compact');['loginF','regF','resetF','step2F'].forEach(id=>el(id).style.display='none');el('resetF').style.display='flex';}

let s2Intent='both',s2SelTags=[];
let postSubjectCategory='all',statusSubjectCategory='all';
function subjectCategoryLabel(key){const c=SUBJECT_CATEGORIES[key];return c?(c[appLang==='en'?'en':'fr']||c.en):key;}
function subjectMatches(s,q){return !q||s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''));}
function subjectItems(category,q){
  const pool=category==='all'?SUBJECTS:(SUBJECT_CATEGORIES[category]?.items||[]);
  return pool.filter(s=>subjectMatches(s,q));
}
function renderSubjectPicker(mode){
  const isPost=mode==='post',prefix=isPost?'post':'status',category=isPost?postSubjectCategory:statusSubjectCategory;
  const search=el(prefix+'SubjectSearch'),cats=el(prefix+'SubjectCats'),options=el(isPost?'tagSel':'stSubjSel'),selected=el(prefix+'SubjectSelected');
  if(!cats||!options)return;
  const q=(search?.value||'').trim();
  cats.innerHTML=[['all',appLang==='en'?'All':'Tous'],...Object.keys(SUBJECT_CATEGORIES).map(k=>[k,subjectCategoryLabel(k)])].map(([key,label])=>`<button type="button" class="subjectCategoryTab${category===key?' active':''}" onclick="selectSubjectCategory('${mode}','${key}')">${esc(label)}</button>`).join('');
  const values=isPost?selTags:(selStatusSubject?[selStatusSubject]:[]);
  selected.innerHTML=values.map(s=>`<span class="subjectChip">${esc(s)} <button type="button" aria-label="Remove ${esc(s)}" onclick="${isPost?`togglePostSubject('${e2(s)}')`:`toggleStatusSubject('${e2(s)}')`}">×</button></span>`).join('');
  const items=subjectItems(category,q);
  options.innerHTML=items.length?items.map(s=>`<button type="button" class="tag${values.includes(s)?' sel':''}" onclick="${isPost?`togglePostSubject('${e2(s)}')`:`toggleStatusSubject('${e2(s)}')`}">${esc(s)}</button>`).join(''):`<span class="subjectEmpty">${appLang==='en'?'No subject found':'Aucune matière trouvée'}</span>`;
}
function selectSubjectCategory(mode,key){if(mode==='post')postSubjectCategory=key;else statusSubjectCategory=key;renderSubjectPicker(mode);}
function togglePostSubject(s){
  if(selTags.includes(s))selTags=selTags.filter(t=>t!==s);
  else if(el('pType')?.value==='Group')selTags=[s];
  else if(selTags.length<5)selTags.push(s);
  else return showToast(appLang==='en'?'You can select up to 5 subjects':'Tu peux sélectionner au maximum 5 matières');
  renderSubjectPicker('post');
}
function setupSubjectPicker(){
  [['post','postSubjectSearch'],['status','statusSubjectSearch']].forEach(([mode,id])=>el(id)?.addEventListener('input',()=>renderSubjectPicker(mode)));
}

function showStep2(){
  el('auth')?.classList.add('auth-compact');
  ['loginF','regF','resetF'].forEach(id=>el(id).style.display='none');
  el('step2F').style.display='flex';
  el('asub').textContent='Step 2 of 2 — Your Profile';
  // Populate countries
  const sc=el('s2C');
  if(sc.options.length<=1){COUNTRIES.forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;sc.appendChild(o);});}
  // Populate subject tags
  const st=el('s2Tags');
  if(!st.children.length){
    SUBJECTS.forEach(s=>{
      const b=document.createElement('button');
      b.type='button';
      b.textContent=s;
      b.style.cssText='padding:4px 10px;border-radius:20px;font-size:11px;font-weight:bold;border:2px solid rgba(255,255,255,.5);color:rgba(255,255,255,.8);cursor:pointer;background:transparent;margin:2px;';
      b.onclick=()=>{
        if(s2SelTags.includes(s)){s2SelTags=s2SelTags.filter(t=>t!==s);b.style.background='transparent';b.style.color='rgba(255,255,255,.8)';}
        else{s2SelTags.push(s);b.style.background='rgba(255,255,255,.25)';b.style.color='#fff';}
      };
      st.appendChild(b);
    });
  }
  setIntent('both');
}
function setIntent(v){
  s2Intent=v;
  ['need','help','both'].forEach(t=>{
    const b=el('s2'+t.charAt(0).toUpperCase()+t.slice(1)+'Btn');
    if(b){b.style.background=v===t?'rgba(243,156,18,.8)':'transparent';b.style.color=v===t?'#fff':'rgba(255,255,255,.7)';b.style.borderColor=v===t?'#F39C12':'rgba(255,255,255,.4)';}
  });
}
async function completeProfile(){
  if(!CU)return;
  const uni=el('s2U').value.trim(),course=el('s2Co').value.trim(),year=el('s2Y').value.trim(),country=el('s2C').value;
  if(!country){el('s2Err').textContent='Please select your country';return;}
  if(!uni){el('s2Err').textContent='Please enter your university or school';return;}
  if(!course){el('s2Err').textContent='Please enter your course or major';return;}
  el('s2Err').textContent='';
  showOv(true);
  try{
    await db.collection('users').doc(CU.uid).set({country,uni,course,year,tags:s2SelTags,intent:s2Intent},{merge:true});
    await loadPro();
    el('auth').style.display='none';
    showOv(false);
    tab('home');
  }catch(e){el('s2Err').textContent='❌ '+e.message;showOv(false);}
}
async function doLogin(){
  const e=v('lE'),p=v('lP');
  if(!e||!p){el('lErr').textContent=aT('Fill all fields','Remplissez tous les champs');return;}
  el('lErr').textContent='';
  const btn=document.querySelector('#loginF .abtn');
  if(btn){btn.disabled=true;btn.textContent='Logging in...';}
  try{
    await auth.signInWithEmailAndPassword(e,p);
    // onAuthStateChanged will handle the rest
  }catch(err){
    el('lErr').textContent=fErr(err.code);
    if(btn){btn.disabled=false;btn.textContent='🔐 Login';}
  }
}
let _googleBusy=false;
async function ensureGoogleUserDoc(u){
  const sn=await db.collection('users').doc(u.uid).get();
  if(!sn.exists){
    await db.collection('users').doc(u.uid).set({name:u.displayName||'User',email:u.email||'',country:'',uni:'',course:'',year:'',langs:[],bio:'',skills:[],status:'Online',photo:u.photoURL||'',uid:u.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    notifyAllExcept(u.uid,'🎓','New Member!',`${u.displayName||'Someone'} just joined StudyLink!`);
  }
}
async function doGoogle(){
  // A second tap while a popup is open is what produced "cancelled-popup-request".
  if(_googleBusy)return;
  _googleBusy=true;
  const btns=document.querySelectorAll('.abtn.g');
  btns.forEach(b=>b.disabled=true);
  try{
    const r=await auth.signInWithPopup(GP);
    await ensureGoogleUserDoc(r.user);
  }catch(err){
    const c=err&&err.code;
    if(c==='auth/cancelled-popup-request'||c==='auth/popup-closed-by-user'){/* user closed it or tapped twice: nothing to show */}
    else if(c==='auth/popup-blocked'||c==='auth/operation-not-supported-in-this-environment'){
      try{await auth.signInWithRedirect(GP);return;}catch(e2){showToast('❌ '+fErr(e2&&e2.code));}
    }else showToast('❌ '+fErr(c));
  }finally{
    _googleBusy=false;btns.forEach(b=>b.disabled=false);
  }
}
try{auth.getRedirectResult().then(r=>{if(r&&r.user)return ensureGoogleUserDoc(r.user);}).catch(e=>{if(e&&e.code&&e.code!=='auth/no-auth-event')showToast('❌ '+fErr(e.code));});}catch(e){}
async function doReg(){
  const name=v('rN'),email=v('rE'),pass=v('rP');
  if(!name||!email||!pass){el('rErr').textContent=aT('Fill all fields','Remplissez tous les champs');return;}
  if(pass.length<6){el('rErr').textContent=fErr('auth/weak-password');return;}
  el('rErr').textContent='';
  const btn=document.querySelector('#regF .abtn');
  if(btn){btn.disabled=true;btn.textContent='Creating...';}
  try{
    const c=await auth.createUserWithEmailAndPassword(email,pass);
    CU=c.user;
    await db.collection('users').doc(c.user.uid).set({name,email,country:'',uni:'',course:'',year:'',langs:[],bio:'',skills:[],tags:[],intent:'both',status:'Online',photo:'',uid:c.user.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    notifyAllExcept(c.user.uid,'🎓','New Member!',`${name} just joined StudyLink!`);
    if(btn){btn.disabled=false;btn.textContent='Create Account';}
    showStep2();
  }catch(err){
    el('rErr').textContent=fErr(err.code);
    if(btn){btn.disabled=false;btn.textContent='Create Account';}
  }
}
async function doReset(){
  const e=v('resetE');if(!e){el('resetErr').textContent='Enter email';return;}
  showOv(true);
  try{await auth.sendPasswordResetEmail(e);showToast('📧 Reset email sent!');showLogin();}
  catch(err){el('resetErr').textContent=fErr(err.code);}
  showOv(false);
}
async function notifyAllExcept(senderUid,icon,title,body,extra={}){
  try{
    const sn=await db.collection('users').get();
    const b=db.batch();
    sn.docs.forEach(d=>{
      if(d.id!==senderUid){
        b.set(db.collection('notifications').doc(),{toUid:d.id,icon,title,body,...extra,read:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      }
    });
    await b.commit();
  }catch(e){console.log(e);}
}
function aT(en,fr){return appLang==='fr'?fr:en;}
function fErr(c){
  const bad=aT('Incorrect email or password. If you signed up with Google, use “Continue with Google”.','Email ou mot de passe incorrect. Si vous avez créé votre compte avec Google, utilisez « Continuer avec Google ».');
  const m={
    'auth/invalid-login-credentials':bad,
    'auth/invalid-credential':bad,
    'auth/wrong-password':bad,
    'auth/user-not-found':aT('No account found with this email.','Aucun compte trouvé avec cet email.'),
    'auth/invalid-email':aT('Invalid email address.','Adresse email invalide.'),
    'auth/missing-password':aT('Enter your password.','Entrez votre mot de passe.'),
    'auth/email-already-in-use':aT('This email is already registered.','Cet email est déjà utilisé.'),
    'auth/weak-password':aT('Password must have at least 6 characters.','Le mot de passe doit contenir au moins 6 caractères.'),
    'auth/too-many-requests':aT('Too many attempts. Try again in a few minutes.','Trop de tentatives. Réessayez dans quelques minutes.'),
    'auth/network-request-failed':aT('No internet connection. Check your network and try again.','Pas de connexion internet. Vérifiez votre réseau et réessayez.'),
    'auth/user-disabled':aT('This account has been disabled.','Ce compte a été désactivé.'),
    'auth/popup-blocked':aT('The Google window was blocked. Allow pop-ups and try again.','La fenêtre Google a été bloquée. Autorisez les pop-ups et réessayez.'),
    'auth/account-exists-with-different-credential':aT('An account already exists with this email. Sign in with your password.','Un compte existe déjà avec cet email. Connectez-vous avec votre mot de passe.'),
    'auth/unauthorized-domain':aT('This website is not authorized for Google sign-in.','Ce site n’est pas autorisé pour la connexion Google.'),
    'auth/operation-not-allowed':aT('This sign-in method is not enabled.','Cette méthode de connexion n’est pas activée.')
  };
  return m[c]||aT('Something went wrong. Please try again.','Une erreur est survenue. Réessayez.');
}
async function doOut(){
  if(signOutInProgress)return;
  if(!window.confirm('Disconnect?'))return;
  signOutInProgress=true;
  const button=el('disconnectBtn')||document.querySelector('#Pme .btn.g');
  if(button){button.disabled=true;button.setAttribute('aria-busy','true');button.textContent='Disconnecting...';}
  try{
    // Presence is best-effort and must never block authentication sign-out.
    await Promise.race([setPresence('Offline'),new Promise(resolve=>setTimeout(resolve,1500))]);
  }catch(e){}
  try{
    await auth.signOut();
    // Do not wait for the auth observer: Firebase sign-out is complete locally.
    resetLoggedOutUi();
  }catch(e){
    signOutInProgress=false;
    if(button){button.disabled=false;button.removeAttribute('aria-busy');button.textContent='Disconnect';}
    showToast('❌ Unable to disconnect. Please try again.');
  }
}
async function delAccount(){
  if(!confirm('Delete account permanently?'))return;
  showOv(true);
  try{
    await setPresence('Offline');
    const b=db.batch();
    const ps=await db.collection('posts').where('uid','==',CU.uid).get();
    ps.docs.forEach(d=>b.delete(d.ref));
    b.delete(db.collection('users').doc(CU.uid));
    await b.commit();await CU.delete();
  }catch(e){showToast('❌ Sign out and back in first');showOv(false);}
}

// ── PROFILE ──
async function loadPro(){
  try{
    const sn=await db.collection('users').doc(CU.uid).get();
    if(sn.exists){
      MP=sn.data();myPho=MP.photo||'';
      el('topN').textContent=MP.name||'';
      el('uN').value=MP.name||'';el('uBio').value=MP.bio||'';
      el('uU').value=MP.uni||'';el('uCo').value=MP.course||'';
      el('uY').value=MP.year||'';
      el('uL').value=(MP.langs||[]).join(', ');
      el('uSk').value=(MP.skills||[]).join(', ');
      if(MP.country)el('uC').value=MP.country;
      if(MP.intent)setEIntent(MP.intent);else setEIntent('both');
      if(MP.photo){el('myPic').innerHTML=`<img src="${MP.photo}">`;el('pcPic').innerHTML=`<img src="${MP.photo}">`;}
      el('myDot').className='odot online';
      el('pcDot').className='odot online';
      if(MP.name){updatePC();el('pcardEl').style.display='flex';el('EF').style.display='none';}
      else el('EF').style.display='block';
    }else el('EF').style.display='block';
  }catch(e){console.log(e);}
}
function showEF(){el('EF').style.display='block';el('EF').scrollIntoView({behavior:'smooth'});}
function hideEF(){el('EF').style.display='none';}
function openProfile(uid,profileData=null){
  const u=profileData||allUsers.find(x=>x.uid===uid);
  if(!u)return showToast('Profil introuvable');
  pushModalState();
  curProfileUid=uid;
  const profileStatus=activeStatusOf(u);
  const profileRingClass=profileStatus?.category?`ring-outline-${profileStatus.category}`:'';
  el('pvAvatar').className=`profile-view-avatar ${profileRingClass}`.trim();
  el('pvAvatar').innerHTML=u.photo?`<img src="${u.photo}" style="width:100%;height:100%;object-fit:cover;">`:esc((u.name||'?')[0]||'?').toUpperCase();
  el('pvName').textContent=u.name||'Utilisateur';
  el('pvMeta').innerHTML=`${getFlag(u.country||'')} ${esc(u.country||'—')} | ${esc(u.uni||'—')}`;
  el('pvMeta2').textContent=`${u.course||'—'} ${u.year?'('+u.year+')':''}`;
  el('pvBio').textContent=u.bio||'';
  el('pvBio').style.display=u.bio?'block':'none';
  el('pvIntent').innerHTML=getIntentBadge(u.intent||'');
  el('pvLangs').innerHTML=(u.langs||[]).map(l=>`<span class="lang-chip">${esc(l)}</span>`).join('');
  el('pvSkills').innerHTML=(u.skills||[]).map(s=>`<span class="tbadge" style="background:#fff3e0;color:#e65100;">${esc(s)}</span>`).join('');
  const isSelf=uid===CU?.uid;
  el('pvMsgBtn').style.display=isSelf?'none':'block';
  el('pvMsgBtn').onclick=()=>{closeProfileView(true);openChat(u.name||'',uid);};
  const invBtn=el('pvInviteBtn');
  if(invBtn){
    if(isSelf){invBtn.style.display='none';if(el('pvInviteMoreBtn'))el('pvInviteMoreBtn').style.display='none';}
    else updateProfileInviteBtn(uid);
  }
  const stEl=el('pvStudyTogether');
  if(stEl){
    stEl.innerHTML='';
    if(!isSelf&&CU?.uid){
      db.collection('studyInvites').where('status','==','accepted').where('fromUid','==',CU.uid).where('toUid','==',uid).get()
        .then(async a=>{
          const b=await db.collection('studyInvites').where('status','==','accepted').where('fromUid','==',uid).where('toUid','==',CU.uid).get();
          const courses=[...new Set([...a.docs,...b.docs].map(d=>d.data().course).filter(Boolean))];
          if(!courses.length)return;
          stEl.innerHTML=`<div style="font-size:11.5px;color:#7b2ff7;font-weight:700;margin-bottom:6px;">${t('study_together_label')}</div>`+courses.map(c=>`<span class="tbadge" style="background:#f2e6ff;color:#6b21c9;">${ic('book','1em')} ${esc(c)}</span>`).join('');
        }).catch(()=>{});
    }
  }
  el('statusView').style.display='none';
  el('stVMenu').style.display='none';
  el('profileView').style.display='flex';
  el('profileView').scrollTop=0;
}
function closeProfileView(preserveHistory=false){el('profileView').style.display='none';if(!preserveHistory)consumeModalState();}
const _flagNeedsImg=/Windows/i.test(navigator.userAgent||'');
function getFlag(country){
  const idx=COUNTRIES.indexOf(country);
  const emoji=idx>=0&&FLAGS[idx]?FLAGS[idx]:'🌍';
  // Windows does not draw flag emoji (it shows letters like "RW"): use a small flag image there.
  if(_flagNeedsImg){
    const cps=[...emoji].map(c=>c.codePointAt(0));
    if(cps.length===2&&cps.every(c=>c>=0x1F1E6&&c<=0x1F1FF)){
      const code=cps.map(c=>String.fromCharCode(c-0x1F1E6+97)).join('');
      return '<img src="https://flagcdn.com/w40/'+code+'.png" alt="'+code.toUpperCase()+'" loading="lazy" style="width:18px;height:13px;object-fit:cover;border-radius:2px;vertical-align:-2px;">';
    }
  }
  return emoji;
}
function bothIntentIcon(){return `<svg class="intent-vector intent-vector-both" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="display:block;flex:0 0 16px;fill:currentColor;"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`;}
function getIntentBadge(intent){
  if(intent==='need')return`<span class="intent-badge intent-need" style="display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:10px;font-size:11px;font-weight:bold;background:#fff1e0;color:#c2570a;margin-top:3px;">${intentVectorIcon('aide')}<span>${t('badge_needs_help')}</span></span>`;
  if(intent==='help')return`<span class="intent-badge intent-help" style="display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:10px;font-size:11px;font-weight:bold;background:#e3f8f4;color:#000;margin-top:3px;">${intentVectorIcon('givehelp')}<span>${t('badge_can_help')}</span></span>`;
  if(intent==='both')return`<span class="intent-badge intent-both" style="display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:10px;font-size:11px;font-weight:bold;background:#e8f0ff;color:#2563eb;margin-top:3px;">${bothIntentIcon()}<span>${t('me_both')}</span></span>`;
  return '';
}
function updatePC(){
  if(!MP)return;
  el('pcPic').innerHTML=MP.photo?`<img src="${MP.photo}">`:'👤';
  el('pcDot').className='odot online';
  el('pcName').textContent=MP.name||'';
  el('pcBio').textContent=MP.bio||'';
  el('pcInfo').innerHTML=getFlag(MP.country||'')+' '+(MP.country||'—')+' | '+ic('landmark')+' '+esc(MP.uni||'—')+' | '+ic('book')+' '+esc(MP.course||'—');
  // Intent badge — add after pcInfo
  let ib=el('pcIntent');
  if(!ib){ib=document.createElement('div');ib.id='pcIntent';el('pcardEl').querySelector('div:last-child').appendChild(ib);}
  ib.innerHTML=getIntentBadge(MP.intent||'both');
}
function loadPic(e){
  if(!e.target.files[0])return;
  const r=new FileReader();
  r.onload=()=>{myPho=r.result;el('myPic').innerHTML=`<img src="${r.result}">`;showToast('📷 Photo ready');};
  r.readAsDataURL(e.target.files[0]);
}
let eIntent='both';
function setEIntent(v){
  eIntent=v;
  ['need','help','both'].forEach(kind=>{
    const b=el('e'+kind.charAt(0).toUpperCase()+kind.slice(1)+'Btn');
    if(!b)return;
    if(kind==='need')b.innerHTML=`${intentVectorIcon('aide')}<span>${t('me_get_help')}</span>`;
    else if(kind==='help')b.innerHTML=`${intentVectorIcon('givehelp')}<span>${t('me_give_help')}</span>`;
    else b.innerHTML=`${bothIntentIcon()}<span>${t('me_both')}</span>`;
    b.style.background=v===kind?(kind==='need'?'#fff1e0':kind==='help'?'#e3f8f4':'var(--btnB)'):'transparent';
    b.style.color=v===kind?(kind==='need'?'#c2570a':kind==='help'?'#000':'#fff'):'var(--txt)';
    b.style.borderColor=v===kind?(kind==='need'?'#c2570a':kind==='help'?'#000':'var(--btnB)'):'var(--brd)';
  });
}
async function savePro(){
  if(!CU)return;
  const name=v('uN');if(!name){showToast(t('me_toast_name_required'));return;}
  const langs=v('uL').split(',').map(l=>l.trim()).filter(Boolean);
  const skills=v('uSk').split(',').map(s=>s.trim()).filter(Boolean);
  const data={name,bio:v('uBio'),country:el('uC').value||'',uni:v('uU'),course:v('uCo'),year:v('uY'),langs,skills,intent:eIntent,status:'Online',photo:myPho};
  showOv(true);
  try{
    await db.collection('users').doc(CU.uid).set(data,{merge:true});
    MP={...MP,...data};el('topN').textContent=name;updatePC();
    el('pcardEl').style.display='flex';el('EF').style.display='none';
    showToast(t('me_toast_saved'));
  }catch(e){showToast('❌ '+e.message);}
  showOv(false);
}

// ── USERS ──
let _usersRenderTimer=null,_lastOnlineSig='';
function onlineSignature(){return allUsers.map(u=>u.uid+':'+getStatusInfo(u.status,u.lastSeen).cls).join('|');}
function renderUsersDependentViews(){
  _lastOnlineSig=onlineSignature();
  if(curGrp)renderGroupPresence();
  renderStatusBar();
  if(el('Pfind')&&el('Pfind').style.display!=='none')renderFind(el('findQ')?.value||'');
  if(el('Phome')&&el('Phome').style.display!=='none'&&cachedPosts.length>0)renderHome(cachedPosts,_feedShown);
  if(el('Pmsgs')&&el('Pmsgs').style.display!=='none'&&typeof renderInbox==='function')renderInbox(el('inboxQ')?.value||'');
  if(curChat)updateChatSub();
}
function scheduleUsersRender(){
  if(_usersRenderTimer)return;
  _usersRenderTimer=setTimeout(()=>{_usersRenderTimer=null;try{renderUsersDependentViews();}catch(e){console.warn('users render:',e);}},600);
}
function listenUsers(){
  // Every online user rewrites lastSeen about twice a minute. Rebuilding the feed, Find and
  // Messages on each of those writes made phones heavy enough to be closed by Android,
  // so only real changes (status, name, photo, ...) repaint, and at most once per 600 ms.
  db.collection('users').onSnapshot(sn=>{
    const prev=new Map(allUsers.map(u=>[u.uid,u]));
    allUsers=sn.docs.map(d=>({...d.data({serverTimestamps:'estimate'}),uid:d.id}));
    try{const me=allUsers.find(u=>u.uid===CU?.uid);if(me&&MP?.status&&document.visibilityState!=='hidden'){me.status=MP.status;me.lastSeen=null;}}catch(e){}
    // Remember when each new heartbeat reached THIS device.
    try{if(!sn.metadata.fromCache)sn.docChanges().forEach(ch=>{if(ch.type!=='modified')return;const ms=lastSeenMillis(ch.doc.data({serverTimestamps:'estimate'}).lastSeen);if(ms&&!window._lsObservedAt[ms])window._lsObservedAt[ms]=Date.now();});}catch(e){}
    // Measure how far this device's clock is from the server's, using our own
    // heartbeat (lastSeen is written by the server).
    try{
      const mine=sn.docs.find(d=>d.id===CU?.uid);
      if(mine&&!mine.metadata.hasPendingWrites&&!mine.metadata.fromCache){
        const ls=mine.data().lastSeen,ms=ls?.toDate?ls.toDate().getTime():0;
        if(ms){const sample=Date.now()-ms;window._clockSkewMs=(window._clockSkewMs===undefined)?sample:Math.min(window._clockSkewMs,sample);}
      }
    }catch(e){}
    let need=prev.size===0;
    sn.docChanges().forEach(ch=>{
      if(need)return;
      if(ch.type!=='modified'){need=true;return;}
      const o=prev.get(ch.doc.id),n=ch.doc.data({serverTimestamps:'estimate'});
      if(!o){need=true;return;}
      const keys=new Set([...Object.keys(o),...Object.keys(n)]);
      keys.delete('lastSeen');keys.delete('uid');
      for(const k of keys){if(JSON.stringify(o[k])!==JSON.stringify(n[k])){need=true;break;}}
    });
    if(need)scheduleUsersRender();
  },e=>console.log('users:',e));
  // A user whose heartbeat stopped becomes "offline" without any document change.
  if(!window._onlineSigTimer)window._onlineSigTimer=setInterval(()=>{
    const cut=Date.now()-600000,o=window._lsObservedAt;
    for(const k in o){if(o[k]<cut)delete o[k];}
    if(allUsers.length&&onlineSignature()!==_lastOnlineSig)scheduleUsersRender();
  },20000);
}
let statusServerRefreshAt=0,statusServerRefreshPromise=null;
async function refreshStatusesFromServer(force=false){
  if(!CU)return;
  const now=Date.now();
  if(!force&&now-statusServerRefreshAt<15000)return;
  if(statusServerRefreshPromise)return statusServerRefreshPromise;
  statusServerRefreshAt=now;
  statusServerRefreshPromise=db.collection('users').get({source:'server'}).then(sn=>{
    const fresh=sn.docs.map(d=>({...d.data({serverTimestamps:'estimate'}),uid:d.id}));
    const byUid=new Map(fresh.map(u=>[u.uid,u]));
    allUsers=allUsers.map(u=>byUid.get(u.uid)||u);
    fresh.forEach(u=>{if(!allUsers.some(x=>x.uid===u.uid))allUsers.push(u);});
    const mine=byUid.get(CU.uid);
    if(mine){MP={...MP,...mine};myPho=MP.photo||myPho;}
    renderStatusBar();
  }).catch(e=>console.warn('status server refresh:',e?.code||e)).finally(()=>{statusServerRefreshPromise=null;});
  return statusServerRefreshPromise;
}
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible')void refreshStatusesFromServer(true);
});
window.addEventListener('pageshow',()=>void refreshStatusesFromServer(true));

// ── VISIBILITY ──
function visibilityText(value){return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function visibilityWords(value,kind){
  const ignored=kind==='university'?new Set(['university','uni','college','school','institution','institute']):new Set();
  return visibilityText(value).replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).filter(word=>word&&!ignored.has(word));
}
function sameAudienceValue(a,b,kind){
  const left=visibilityWords(a,kind),right=visibilityWords(b,kind);
  return left.length>0&&right.length>0&&left.some(word=>right.includes(word));
}
function sameAudienceField(owner,viewer,kind){
  const ownerValue=kind==='country'?owner?.country:(kind==='university'?owner?.uni:owner?.course);
  const viewerValue=kind==='country'?viewer?.country:(kind==='university'?viewer?.uni:viewer?.course);
  return sameAudienceValue(ownerValue,viewerValue,kind);
}
function rememberStatusVisibility(value){
  if(!['anyone','country','university','major'].includes(value))return;
  localStorage.setItem('statusVisibility',value);
  if(MP)MP.statusVisibility=value;
  if(CU)db.collection('users').doc(CU.uid).set({statusVisibility:value},{merge:true}).catch(()=>{});
}
function canViewVisibility(content,viewer,owner){
  if(!viewer||!owner)return false;
  if(content?.uid&&content.uid===viewer.uid)return true;
  const rule=visibilityText(content?.visibility);
  if(!rule||rule==='anyone'||rule==='public')return true;
  const vp=viewer.uid===CU?.uid?(allUsers.find(u=>u.uid===viewer.uid)||MP):(viewer.profile||viewer);
  if(rule==='country')return sameAudienceField(owner,vp,'country');
  if(rule==='university'||rule==='uni')return sameAudienceField(owner,vp,'university');
  if(rule==='major'||rule==='course'||rule==='major/course')return sameAudienceField(owner,vp,'major');
  return true;
}
function visiblePosts(posts){return (posts||[]).filter(p=>canViewVisibility(p,CU,allUsers.find(u=>u.uid===p.uid)||p.user||{}));}

// ── POSTS ──
let cachedPosts=[],lastPostCount=0,_feedShown=10;
let myGroupMembershipIds=new Set(),myGroupMembershipUnsub=null;
function listenMyGroupMemberships(){
  if(!CU?.uid)return;
  if(myGroupMembershipUnsub)myGroupMembershipUnsub();
  myGroupMembershipUnsub=db.collection('groups').where('members','array-contains',CU.uid).onSnapshot(sn=>{
    myGroupMembershipIds=new Set(sn.docs.map(d=>d.id));
    if(el('Phome')?.style.display!=='none')renderHome(cachedPosts,_feedShown);
    if(el('Pfind')?.style.display!=='none'&&findTop==='groups')renderFindGroups(el('findGQ')?.value||'');
  },e=>console.warn('group membership listener:',e?.code||e));
}
let feedLoadTimer=null;
function feedLoadingFallback(message){
  if(cachedPosts.length)return;
  const feed=el('feed');
  if(!feed||!String(feed.textContent||'').includes('Loading')&&!String(feed.textContent||'').includes('Chargement'))return;
  feed.innerHTML=`<p style="text-align:center;color:#888;padding:20px;">${esc(message||'Feed unavailable. Tap Home to retry.')}</p>`;
}
// Counts posts (yours or other people's) that appeared while Home was not on screen.
let _feedKnownIds=new Set(),_feedBaseline=false,_feedUnseen=new Set();
function paintFeedBadge(){
  const b=el('feedB');if(!b)return;
  const n=_feedUnseen.size;
  b.textContent=n>9?'9+':String(n);
  b.style.display=n>0?'inline-flex':'none';
}
function trackNewFeedPosts(sn,isHomeVisible){
  let changed=false;
  sn.docs.forEach(d=>{
    if(_feedKnownIds.has(d.id))return;
    _feedKnownIds.add(d.id);
    if(_feedBaseline&&!isHomeVisible){_feedUnseen.add(d.id);changed=true;}
  });
  // The first answer from the server is the baseline; anything after it is "new".
  if(!_feedBaseline&&!sn.metadata.fromCache)_feedBaseline=true;
  if(changed)paintFeedBadge();
}
function listenPosts(){
  // Listen to latest 30 posts in real-time; we only render _feedShown of them.
  // On mobile, a stalled Firestore stream used to leave the initial Loading...
  // text forever. Show a recoverable state instead of blocking the app shell.
  clearTimeout(feedLoadTimer);
  feedLoadTimer=setTimeout(()=>feedLoadingFallback(appLang==='fr'?'Le fil met du temps à charger. Appuyez sur Accueil pour réessayer.':'The feed is taking too long to load. Tap Home to retry.'),12000);
  db.collection('posts').orderBy('createdAt','desc').limit(30).onSnapshot(sn=>{
    clearTimeout(feedLoadTimer);
    const newPosts=sn.docs.map(d=>({id:d.id,...d.data()}));
    const isHomeVisible=el('Phome')&&el('Phome').style.display!=='none';
    trackNewFeedPosts(sn,isHomeVisible);
    cachedPosts=newPosts;lastPostCount=cachedPosts.length;
    if(isHomeVisible)renderHome(cachedPosts,_feedShown);
  },e=>{
    clearTimeout(feedLoadTimer);
    console.warn('posts listener:',e?.code||e?.message||e);
    feedLoadingFallback(appLang==='fr'?'Impossible de charger le fil. Appuyez sur Accueil pour réessayer.':'The feed could not load. Tap Home to retry.');
  });
}
function loadMorePosts(){
  setDataRefresh(true);
  _feedShown+=10;
  renderHome(cachedPosts,_feedShown);
  // If we've exhausted the local 30, fetch more from Firestore
  if(_feedShown>cachedPosts.length){
    const lastDoc=cachedPosts[cachedPosts.length-1];
    if(!lastDoc)return;
    db.collection('posts').orderBy('createdAt','desc')
      .startAfter(lastDoc.createdAt||0).limit(10).get()
      .then(sn=>{
        const more=sn.docs.map(d=>({id:d.id,...d.data()}));
        if(more.length){cachedPosts=[...cachedPosts,...more];renderHome(cachedPosts,_feedShown);}
        else{showToast('All posts loaded');}
      }).catch(()=>{}).finally(()=>setTimeout(()=>setDataRefresh(false),260));
  }else{
    setTimeout(()=>setDataRefresh(false),260);
  }
}
function toggleGN(val){
  el('gnW').style.display=val==='Group'?'block':'none';
  el('gnDescW').style.display=val==='Group'?'block':'none';
  el('pVisWrap').style.display=val==='Group'?'none':'block';
  if(el('postMessageWrap'))el('postMessageWrap').style.display=val==='Group'?'none':'block';
  const tagsLabel=el('postTagsLabel');
  if(tagsLabel){
    const key=val==='Group'?'group_course_subject_label':'post_tags_label';
    tagsLabel.setAttribute('data-i18n',key);
    tagsLabel.textContent=t(key);
  }
  if(val==='Group'&&selTags.length>1){selTags=selTags.slice(0,1);renderSubjectPicker('post');}
}
let gPhotoDataUrl=null;
function previewGroupPhoto(input){
  const file=input.files&&input.files[0];
  if(!file)return;
  gPhotoDataUrl=file;
  const reader=new FileReader();
  reader.onload=()=>{el('gPhotoPreview').innerHTML=`<img src="${reader.result}" style="width:100%;height:100%;object-fit:cover;">`;};
  reader.readAsDataURL(file);
}
async function addPost(){
  if(!MP?.name)return alert('Complete your profile first');
  const type=el('pType').value;
  const rawText=v('pText');
  const gname=type==='Group'?v('gName'):'';
  const gdesc=type==='Group'?v('gDesc'):'';
  const text=type==='Group'?(gdesc||rawText||''):rawText;
  if(type!=='Group'&&!text)return alert('Write something');
  if(type==='Group'&&!gname)return alert(t('post_group_name_required'));
  const visibility=type==='Group'?'anyone':(el('pVisibility')?.value||'anyone');
  const whoCanJoin=type==='Group'?(el('gWhoCanJoin')?.value||'anyone'):'anyone';
  const howCanJoin=type==='Group'?(el('gHowCanJoin')?.value||'direct'):'direct';
  const courseSubject=type==='Group'?(selTags[0]||''):'';
  showOv(true);
  try{
    let groupPhoto='';
    if(type==='Group'&&gPhotoDataUrl){groupPhoto=await uploadCloud(gPhotoDataUrl,'image')||'';}
    const postData={type,text,visibility,tags:[...selTags],courseSubject,groupName:gname,user:{name:MP.name,country:MP.country||'',uni:MP.uni||'',course:MP.course||'',year:MP.year||'',status:'Online',photo:myPho,intent:MP.intent||'both'},uid:CU.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp()};
    if(type==='Group'){postData.whoCanJoin=whoCanJoin;postData.howCanJoin=howCanJoin;postData.groupPhoto=groupPhoto;}
    const ref=db.collection('posts').doc();
    const batch=db.batch();
    batch.set(ref,postData);
    if(type==='Group')batch.set(db.collection('groups').doc(ref.id),{name:gname,description:gdesc,photo:groupPhoto,postId:ref.id,creatorUid:CU.uid,ownerUid:CU.uid,admins:[],members:[CU.uid],whoCanJoin,howCanJoin,whoCanInvite:'owner_admins',whoCanBeInvited:'anyone',blockedUsers:[],creatorCountry:MP.country||'',creatorUni:MP.uni||'',creatorCourse:MP.course||'',creatorTags:[...selTags],courseSubject,pendingRequests:[],createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    await batch.commit();
    // only send to ALERTS (not messages)
    notifyAllExcept(CU.uid,'📢','📢 New Post by '+MP.name,text.substring(0,60),{kind:'post',postId:ref.id,groupName:gname,courseSubject});
    selTags=[];renderSubjectPicker('post');
    el('pText').value='';el('pType').value='Individual';toggleGN('Individual');if(el('pVisibility'))el('pVisibility').value='anyone';el('gName').value='';el('gDesc').value='';gPhotoDataUrl=null;el('gPhotoPreview').innerHTML=ic('house','22px','#e67e22');if(el('gPhotoFile'))el('gPhotoFile').value='';if(el('gWhoCanJoin'))el('gWhoCanJoin').value='anyone';if(el('gHowCanJoin'))el('gHowCanJoin').value='direct';
    showToast('📢 Posted!');tab('home');
  }catch(e){showToast('❌ '+e.message);}
  showOv(false);
}
function closePostMenus(){document.querySelectorAll('.pm.open').forEach(x=>x.classList.remove('open'));}
function togglePostMenu(id,ev){
  if(ev)ev.stopPropagation();
  const m=document.getElementById('pm_'+id);
  const willOpen=!!m&&!m.classList.contains('open');
  closePostMenus();
  if(willOpen)m.classList.add('open');
}
document.addEventListener('click',closePostMenus);
async function delPost(id){
  closePostMenus();
  if(!confirm(aT('Delete this post?','Supprimer cette publication ?')))return;
  try{await db.collection('posts').doc(id).delete();}catch(e){showToast('❌ '+fErr(e&&e.code));}
}
// Heartbeats the viewer actually saw arrive, keyed by their server timestamp. They prove a user was alive
// at that moment on THIS device's clock, so a wrong clock on either phone cannot make an online user look offline.
window._lsObservedAt=window._lsObservedAt||{};
function lastSeenMillis(lastSeen){return lastSeen?(lastSeen.toDate?lastSeen.toDate().getTime():lastSeen*1000):0;}
function lastSeenAgoMs(lastSeen){
  const ms=lastSeenMillis(lastSeen);
  if(!ms)return null;
  const obs=window._lsObservedAt[ms];
  if(obs)return Math.max(0,Date.now()-obs);
  return Math.max(0,(Date.now()-(window._clockSkewMs||0))-ms);
}
function fmtLastSeen(lastSeen){
  const agoMs=lastSeenAgoMs(lastSeen);
  if(agoMs===null)return t('time_active_while_ago');
  const sec=Math.floor(agoMs/1000);
  if(sec<10)return t('time_active_now');
  if(sec<60)return t('time_active_s').replace('{n}',sec);
  const min=Math.floor(sec/60);
  if(min<60)return t('time_active_m').replace('{n}',min);
  const hr=Math.floor(min/60);
  if(hr<24)return t('time_active_h').replace('{n}',hr);
  const dy=Math.floor(hr/24);
  if(dy===1)return t('time_active_yesterday');
  if(dy<7)return t('time_active_d').replace('{n}',dy);
  return t('time_active_week_ago');
}
function getStatusInfo(status,lastSeen){
  // A pending serverTimestamp is null locally: treat it as fresh.
  const _ago=lastSeenAgoMs(lastSeen);
  const _stale=_ago!==null&&_ago>150000;
  // The "Busy" status no longer exists: old stored values count as online.
  if((status==='Online'||status==='Busy')&&!_stale)return{cls:'online',label:t('status_online')};
  return{cls:'offline',label:'⚫ '+fmtLastSeen(lastSeen)};
}
function renderHome(posts,limit){
  const f=el('feed');
  posts=visiblePosts(posts);
  if(!posts?.length){f.innerHTML=`<p style='text-align:center;color:#888;padding:24px;'>${t('home_no_posts')}</p>`;return;}
  const shown=posts.slice(0,limit||10);
  const hasMore=posts.length>(limit||10);
  f.innerHTML='';
  shown.forEach(p=>{
    const isG=p.type==='Group',isOwn=p.uid===CU?.uid,isMember=isG&&(isOwn||myGroupMembershipIds.has(p.id));
    const liveUser=allUsers.find(u=>u.uid===p.uid);
    const du=liveUser||p.user||{}; // prefer live profile data over the stale snapshot saved with the post
    const st=getStatusInfo(du.status,du.lastSeen);
    const tags=(p.tags||[]).map(t=>`<span class="tbadge">${t}</span>`).join('');
    const av=du.photo?`<img src="${du.photo}">`:'👤';
    const intent=du.intent||'';
    f.innerHTML+=`<div class="card ${isG?'grp':''}" data-post-id="${e2(p.id)}">
      <div style="display:flex;gap:10px;margin-bottom:8px;">
        <div class="av-wrap" style="width:54px;height:54px;cursor:pointer;" onclick="openProfile('${p.uid||''}')"><div class="avatar ${statusRingOutlineClass(p.uid)}" style="width:54px;height:54px;">${av}</div><div class="odot ${st.cls}"></div></div>
        <div style="flex:1;overflow:hidden;">
          <b style="color:var(--btnB);font-size:14px;cursor:pointer;" onclick="openProfile('${p.uid||''}')">${esc(du.name||'?')}</b>${isG?` <span style="color:#F39C12;font-size:12px;">${p.groupPhoto?`<img src="${p.groupPhoto}" style="width:20px;height:20px;border-radius:50%;object-fit:cover;vertical-align:middle;">`:ic('house','1em')} ${esc(p.groupName||'')}</span>`:''}
          <p style="font-size:11px;color:var(--sub);margin:2px 0;">${getFlag(du.country||'')} ${du.country||'—'} | ${ic('landmark')} ${du.uni||'—'}</p>
          <p style="font-size:11px;color:var(--sub);margin:2px 0;">${ic('book')} ${du.course||'—'} ${du.year?'('+du.year+')':''}</p>
          ${isG?`<div style="margin-top:2px;">${groupRuleBadgesHtml(p)}</div>`:''}
          ${getIntentBadge(intent)}
        </div>
      </div>
      ${tags?`<div style="margin-bottom:6px;">${tags}</div>`:''}
      <p style="font-size:13px;margin-bottom:8px;">${esc(p.text)}</p>
      <div style="display:flex;gap:6px;">
        ${isG?(isMember
              ?`<button class="btn grp-open" style="flex:1;" onclick="handleGroupAccess('${p.id}','${e2(p.groupName||'Group')}')">${t('group_open')}</button>`
              :myPendingJoinGroupIds.has(p.id)
              ?`<button class="btn" style="flex:1;background:#95a5a6;" disabled>${t('group_request_sent_btn')}</button>`
              :`<button class="btn o" style="flex:1;" onclick="handleGroupAccess('${p.id}','${e2(p.groupName||'Group')}')">${ic('handshake')} ${(p.howCanJoin==='request'||p.accessRule==='request')?t('group_request_to_join'):t('home_join_group')}</button>`):
              `<button class="btn" style="flex:1;" onclick="openChat('${e2(du.name||'')}','${p.uid||''}')">${ic('chat')} ${t('home_message')}</button>`}
        ${isOwn&&!isG?`<div class="pm-wrap"><button class="btn gm-gray" style="width:46px;margin:6px 0 0;padding:9px 0;display:flex;align-items:center;justify-content:center;" onclick="togglePostMenu('${p.id}',event)" aria-label="Options"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button><div class="pm" id="pm_${p.id}"><button onclick="delPost('${p.id}')">${aT('Delete','Supprimer')}</button></div></div>`:''}
      </div>
      ${isG&&p.groupPhoto?`<div style="position:absolute;bottom:-6px;right:-6px;width:30px;height:30px;border-radius:50%;overflow:hidden;border:2px solid var(--card,#fff);box-shadow:0 1px 4px rgba(0,0,0,.3);"><img src="${p.groupPhoto}" style="width:100%;height:100%;object-fit:cover;"></div>`:''}
    </div>`;
  });
  // Load More button — matches your screenshot style
  if(hasMore||posts.length===30){
    f.innerHTML+=`<button onclick="loadMorePosts()" style="display:block;width:100%;padding:14px;margin-top:4px;border:none;border-radius:14px;background:var(--btnB);color:#fff;font-size:15px;font-weight:bold;cursor:pointer;letter-spacing:.3px;">${t('home_load_more')}</button>`;
  }
}

// ── STATUS BAR (render) ──
function statusMillis(ts){
  if(!ts)return null;
  if(typeof ts==='number')return ts;
  if(typeof ts.toMillis==='function')return ts.toMillis();
  if(typeof ts.seconds==='number')return ts.seconds*1000;
  return null;
}
function activeStatusOf(u){
  if(!u||!u.statusPost)return null;
  const createdMs=statusMillis(u.statusPost.createdAt);
  if(!createdMs)return null; // still syncing with server, not ready yet
  if(Date.now()-createdMs>STATUS_TTL_MS)return null;
  return u.statusPost;
}
// Status strip in the WhatsApp style: tall rounded cards, a small round avatar centred at the top,
// the name (smaller) at the bottom. Only the look changed; every card opens the same screens as before.
function stCard(onclick,ringCls,avatarHtml,bgPhoto,bgCls,label){
  const bg=bgPhoto?`<div class="stCardBg" style="background-image:url('${esc(bgPhoto)}')"></div>`:`<div class="stCardBg ${bgCls}"></div>`;
  return `<div class="stCard" onclick="${onclick}">${bg}<div class="stCardShade"></div>
    <div class="stRing stCardRing ${ringCls}">${avatarHtml}</div>
    <div class="stCardLabel">${label}</div>
  </div>`;
}
function stAvatarHtml(photo,name){
  return photo?`<img src="${esc(photo)}" alt="">`:`<div class="stFallback">${esc((name||'?')[0]||'?').toUpperCase()}</div>`;
}
function renderStatusBar(){
  const bar=el('statusScroll');if(!bar||!CU)return;
  const hidden=JSON.parse(localStorage.getItem('hiddenStatusUids')||'[]');
  const mine=allUsers.find(u=>u.uid===CU.uid);
  const myStatus=activeStatusOf(mine);
  // First card: add a status.
  let html=`<div class="stCard stCardAdd" onclick="openStatusCreate()"><div class="stCardBg stBg-add"></div><div class="stCardShade"></div>
    <div class="stRing stCardRing ring-add"><div class="stAvatar">+</div></div>
    <div class="stCardLabel">${t('st_add_card')}</div>
  </div>`;
  if(myStatus){
    html+=stCard(`viewStatus('${CU.uid}')`,myStatus.category?('ring-'+myStatus.category):'ring-photo',stAvatarHtml(myPho,MP?.name),myStatus.photo,'stBg-'+(myStatus.category||'photo'),t('st_you'));
  }
  const others=allUsers.filter(u=>u.uid!==CU.uid&&!hidden.includes(u.uid)&&activeStatusOf(u)&&canViewVisibility(u.statusPost,CU,u)).sort((a,b)=>(statusMillis(b.statusPost.createdAt)||0)-(statusMillis(a.statusPost.createdAt)||0));
  others.forEach(u=>{
    const sp=u.statusPost;
    const seen=(sp.viewedBy||[]).includes(CU.uid);
    const ringCls=seen?'ring-seen':(sp.category?('ring-'+sp.category):'ring-photo');
    html+=stCard(`viewStatus('${u.uid}')`,ringCls,stAvatarHtml(u.photo,u.name),sp.photo,'stBg-'+(sp.category||'photo'),esc(u.name||'?'));
  });
  bar.innerHTML=html;
}

// ── STATUS CREATE ──
const FULL_STATUS_ICONS={
  revision:'<svg class="stVectorIcon" viewBox="0 0 429.819299 511.627946" fill="currentColor"><g transform="translate(-41.109273,511.627946) scale(0.100000,-0.100000)"><path d="M2390 5105 c-399 -76 -704 -362 -803 -755 -29 -115 -30 -329 -3 -445 48 -208 187 -438 329 -545 25 -19 47 -38 47 -41 0 -4 -21 -14 -47 -24 -79 -29 -236 -113 -325 -172 -82 -54 -221 -167 -266 -216 l-23 -24 -156 58 c-85 33 -168 59 -185 59 -48 0 -105 -36 -128 -80 -19 -37 -20 -58 -20 -324 l0 -284 -61 -21 c-162 -54 -280 -184 -324 -356 -62 -243 88 -514 329 -589 l56 -18 0 -307 c0 -280 2 -309 19 -341 10 -19 32 -43 48 -52 50 -30 1654 -628 1683 -628 26 0 1612 590 1678 624 18 9 41 34 52 56 19 37 20 58 20 344 l0 304 61 21 c162 54 280 184 324 356 62 243 -82 504 -324 586 l-61 21 0 284 c0 266 -1 287 -20 324 -23 44 -80 80 -128 80 -17 0 -100 -26 -185 -59 l-156 -58 -23 24 c-45 49 -195 170 -279 225 -88 58 -230 132 -311 163 l-48 18 88 86 c102 99 157 176 218 305 127 269 123 590 -12 859 -132 265 -373 457 -659 528 -106 27 -304 34 -405 14z m303 -299 c321 -62 567 -359 567 -686 0 -169 -74 -351 -192 -476 -219 -231 -534 -288 -818 -148 -79 39 -110 62 -181 133 -71 71 -94 102 -133 181 -140 285 -83 598 148 818 163 155 387 220 609 178z m159 -1716 c131 -27 252 -71 379 -137 97 -50 260 -161 267 -182 1 -4 -209 -88 -468 -185 l-470 -176 -470 176 c-259 97 -469 181 -468 185 7 21 171 133 268 183 159 82 312 131 490 156 104 14 361 4 472 -20z m-1079 -705 l637 -239 0 -889 c0 -707 -3 -888 -12 -885 -7 3 -300 112 -650 243 l-638 239 0 236 0 237 41 12 c55 17 122 85 142 146 25 72 25 598 0 670 -20 61 -87 129 -142 146 l-41 12 0 160 c0 123 3 158 13 155 6 -3 299 -112 650 -243z m2237 87 l0 -159 -41 -12 c-55 -17 -122 -85 -142 -146 -25 -72 -25 -598 0 -670 20 -61 87 -129 142 -146 l41 -12 0 -237 0 -236 -637 -239 c-351 -131 -644 -240 -650 -243 -10 -3 -13 178 -13 885 l0 889 643 242 c353 132 645 241 650 242 4 0 7 -71 7 -158z m-3000 -653 l0 -202 -83 5 c-65 3 -92 9 -121 27 -109 68 -126 221 -36 311 46 46 81 58 173 59 l67 1 0 -201z m3304 172 c21 -13 49 -42 64 -64 23 -34 27 -52 27 -107 0 -55 -4 -73 -27 -107 -42 -64 -87 -86 -185 -91 l-83 -5 0 203 0 203 83 -5 c65 -3 92 -9 121 -27z" fill-rule="evenodd"/></g></svg>',
  session:'<svg class="stVectorIcon" viewBox="0 0 417.505327 467.921033" fill="currentColor"><g transform="translate(-47.500000,489.921033) scale(0.100000,-0.100000)"><path d="M1705 4888 c-139 -26 -301 -148 -368 -276 -63 -120 -67 -147 -67 -431 0 -247 1 -257 23 -296 71 -125 275 -108 326 28 7 17 11 115 11 240 0 117 5 228 10 248 12 43 66 99 112 115 25 10 321 13 1204 13 l1170 1 50 -25 c28 -14 59 -40 74 -62 l25 -37 0 -1846 0 -1846 -25 -38 c-15 -22 -45 -47 -75 -61 l-51 -25 -1180 2 -1180 3 -43 28 c-70 46 -80 83 -81 272 0 179 -11 218 -69 268 -103 86 -256 36 -292 -96 -17 -63 -6 -377 16 -447 59 -193 230 -349 423 -389 37 -8 424 -11 1246 -11 1157 0 1195 1 1270 20 43 11 103 34 135 52 80 45 182 151 219 229 66 135 62 -3 62 2036 0 1305 -3 1868 -11 1905 -20 97 -75 195 -153 272 -83 83 -145 119 -252 146 -75 19 -112 20 -1278 19 -708 -1 -1222 -5 -1251 -11z M2300 3631 c-92 -29 -169 -95 -208 -180 -21 -46 -27 -75 -30 -163 l-5 -108 -666 -2 -666 -3 -56 -26 c-72 -34 -134 -96 -168 -168 l-26 -56 0 -365 0 -365 25 -50 c31 -64 101 -134 165 -165 l50 -25 671 -3 671 -2 5 -113 c3 -93 8 -121 30 -168 30 -65 84 -121 153 -157 44 -24 62 -27 145 -27 81 0 102 4 140 24 25 13 265 204 533 424 376 307 497 412 522 451 89 135 68 312 -52 427 -26 26 -256 213 -511 417 -505 405 -517 413 -635 411 -34 0 -73 -4 -87 -8z" fill-rule="evenodd"/></g></svg>',
  objectif:'<svg class="stVectorIcon" viewBox="0 0 479.912538 479.817243" fill="currentColor"><g transform="translate(-16.087462,495.917788) scale(0.100000,-0.100000)"><path d="M2325 4950 c-611 -63 -1202 -372 -1592 -835 -534 -633 -709 -1497 -462 -2272 244 -761 811 -1328 1572 -1572 693 -221 1470 -105 2074 311 373 256 668 614 842 1020 323 753 253 1586 -192 2271 l-70 108 231 233 c207 207 232 235 232 264 0 39 -38 82 -72 82 -13 0 -122 -29 -243 -64 -121 -35 -222 -62 -224 -60 -2 1 12 106 29 233 31 217 32 231 16 255 -18 28 -54 41 -88 32 -13 -3 -112 -104 -222 -225 l-198 -219 -98 64 c-282 185 -595 302 -957 359 -119 19 -454 27 -578 15z m570 -175 c238 -37 463 -110 670 -215 137 -69 275 -154 275 -168 0 -5 -69 -84 -152 -177 -84 -92 -156 -173 -160 -179 -4 -7 -10 -66 -14 -132 -4 -65 -9 -124 -13 -131 -4 -8 -32 6 -86 43 -163 112 -384 203 -586 240 -130 25 -410 25 -534 1 -326 -64 -575 -195 -806 -426 -231 -232 -366 -487 -425 -806 -26 -138 -26 -392 0 -530 39 -210 119 -408 237 -586 83 -125 281 -323 408 -407 173 -116 379 -200 586 -238 138 -26 392 -26 530 0 319 59 574 194 806 425 230 231 366 487 425 806 26 138 26 392 0 530 -40 216 -136 447 -256 613 -33 46 -60 85 -60 86 0 2 84 20 188 41 l187 38 133 131 132 130 18 -23 c128 -175 266 -474 327 -707 54 -207 69 -331 69 -574 0 -243 -15 -367 -69 -574 -201 -773 -833 -1399 -1612 -1596 -200 -51 -316 -64 -553 -64 -269 0 -424 22 -663 95 -512 157 -969 513 -1249 974 -436 716 -436 1614 0 2330 165 272 415 531 682 706 296 195 652 322 1005 358 124 13 439 5 560 -14z m1368 -288 l-17 -126 -288 -288 -288 -288 0 60 c1 117 -6 107 310 454 161 177 295 320 297 318 2 -3 -4 -61 -14 -130z m54 -455 l-279 -279 -100 -22 c-56 -11 -102 -20 -104 -18 -2 2 117 123 264 270 l267 267 100 29 c55 16 107 30 115 30 8 1 -110 -124 -263 -277z m-1500 -136 c108 -22 218 -58 322 -107 91 -42 262 -152 298 -191 l22 -24 -252 -252 -253 -253 -69 40 c-98 56 -184 82 -290 88 -186 10 -353 -54 -486 -186 -251 -252 -252 -651 0 -901 254 -253 649 -253 901 0 209 209 248 514 99 775 l-40 69 253 253 252 252 24 -22 c39 -36 149 -207 191 -298 49 -105 85 -215 108 -327 24 -120 24 -384 0 -504 -110 -552 -533 -975 -1085 -1085 -120 -24 -384 -24 -504 0 -551 110 -975 534 -1085 1085 -12 61 -17 136 -17 252 0 116 5 191 17 252 116 580 580 1018 1162 1097 98 14 334 6 432 -13z m-144 -871 c60 -16 157 -60 157 -72 0 -4 -79 -86 -175 -183 -154 -155 -175 -180 -175 -209 0 -43 38 -81 81 -81 29 0 54 21 209 175 97 96 179 175 183 175 12 0 56 -97 72 -157 65 -249 -94 -511 -350 -578 -251 -65 -513 94 -580 350 -89 342 237 669 578 580z" fill-rule="evenodd"/></g></svg>',
  pause:'<svg class="stVectorIcon" viewBox="0 0 454.753047 457.438900" fill="currentColor"><g transform="translate(-28.079812,487.438900) scale(0.100000,-0.100000)"><path d="M2410 4870 c-444 -26 -867 -184 -1238 -463 -125 -93 -338 -305 -430 -429 -255 -342 -405 -718 -453 -1137 -17 -152 -7 -475 20 -626 88 -492 313 -916 672 -1260 338 -325 744 -526 1224 -606 241 -41 716 -25 817 27 34 18 46 59 27 92 -25 45 -38 47 -174 28 -376 -52 -701 -20 -1043 103 -519 186 -944 568 -1188 1066 -147 302 -214 591 -214 925 0 91 5 204 10 250 59 486 268 917 610 1260 330 331 747 539 1217 606 145 20 435 20 578 -1 481 -70 892 -279 1231 -626 498 -512 703 -1218 557 -1919 -14 -69 -26 -136 -26 -149 2 -57 88 -87 123 -43 41 50 88 322 97 552 16 432 -97 876 -317 1240 -235 390 -550 681 -952 880 -243 120 -565 210 -808 225 -192 11 -217 12 -340 5z M2523 4460 c-32 -13 -43 -41 -43 -109 0 -52 3 -62 26 -80 35 -28 69 -26 99 4 20 19 25 34 25 74 0 61 -14 95 -47 110 -28 13 -30 13 -60 1z M2502 3917 l-22 -23 0 -660 c0 -513 3 -664 13 -677 6 -9 194 -143 417 -297 439 -303 447 -308 489 -254 24 30 26 43 10 76 -6 13 -173 136 -394 288 l-384 265 -1 628 0 628 -25 24 c-31 32 -74 33 -103 2z M709 2652 c-30 -25 -30 -75 0 -105 18 -18 33 -22 87 -22 57 0 68 3 85 24 25 30 24 76 -1 101 -28 28 -137 29 -171 2z M4229 2652 c-30 -25 -30 -75 0 -105 18 -18 33 -22 87 -22 57 0 68 3 85 24 25 30 24 76 -1 101 -28 28 -137 29 -171 2z M3405 1565 l-25 -24 0 -596 0 -596 25 -24 24 -25 245 0 c260 0 285 4 305 47 16 35 15 1166 -1 1196 -24 45 -31 46 -296 47 l-253 0 -24 -25z m435 -620 l0 -495 -155 0 -155 0 0 495 0 495 155 0 155 0 0 -495z M4222 1578 c-12 -6 -27 -27 -33 -47 -6 -24 -9 -231 -7 -609 l3 -574 28 -24 c28 -24 28 -24 278 -24 l250 0 24 25 25 24 0 596 0 596 -25 24 -24 25 -248 -1 c-157 0 -256 -4 -271 -11z m418 -633 l0 -496 -152 3 -153 3 -3 493 -2 492 155 0 155 0 0 -495z M2523 940 c-32 -13 -43 -41 -43 -109 0 -52 3 -62 26 -80 35 -28 69 -26 99 4 20 19 25 34 25 74 0 61 -14 95 -47 110 -28 13 -30 13 -60 1z" fill-rule="evenodd"/></g></svg>',
  give_help:'<svg class="stVectorIcon" viewBox="0 0 511.873876 422.344605" fill="currentColor"><g transform="translate(-0.126124,467.344605) scale(0.100000,-0.100000)"><path d="M2980 4673 c-181 -9 -381 -81 -575 -207 -138 -90 -283 -214 -505 -432 -200 -197 -218 -212 -260 -219 -68 -11 -191 -57 -256 -96 -75 -44 -219 -188 -263 -261 -76 -130 -111 -257 -111 -406 0 -125 22 -217 82 -342 45 -93 61 -115 147 -200 81 -81 111 -103 191 -143 135 -67 199 -82 355 -82 150 0 217 15 340 74 137 65 259 178 336 310 33 57 36 59 84 65 98 12 258 6 423 -16 201 -26 601 -32 716 -10 121 23 299 88 495 181 105 50 193 91 196 91 3 0 5 -7 5 -15 0 -27 61 -84 102 -95 25 -7 132 -10 288 -8 277 3 277 3 328 78 l22 33 0 714 c0 690 -1 715 -20 752 -13 27 -33 46 -63 60 -40 20 -60 21 -290 21 -150 0 -257 -4 -274 -11 -39 -14 -73 -48 -90 -87 -17 -41 12 -45 -348 55 -324 90 -509 135 -670 163 -120 22 -300 37 -385 33z m270 -198 c223 -23 437 -69 673 -144 105 -34 330 -95 420 -115 l27 -6 0 -523 0 -523 -37 -13 c-21 -7 -121 -53 -223 -101 -198 -94 -359 -153 -462 -169 -182 -28 -455 -22 -693 16 -136 21 -341 21 -504 -1 -172 -23 -316 -20 -337 8 -56 77 4 221 109 261 23 8 155 37 292 64 303 60 402 88 521 147 157 77 241 181 252 312 14 173 -86 307 -244 328 -64 8 -174 -9 -278 -43 -99 -33 -318 -141 -445 -220 l-95 -59 -75 40 c-42 22 -109 50 -149 61 l-72 21 157 155 c158 155 292 268 412 349 79 53 248 134 321 153 72 20 259 21 430 2z m1710 -785 l0 -670 -215 0 -215 0 0 670 0 670 215 0 215 0 0 -670z m-1919 150 c49 0 88 -90 69 -160 -30 -111 -172 -185 -483 -251 -132 -28 -143 -29 -152 -13 -5 9 -33 49 -61 88 l-50 72 95 56 c128 75 260 140 351 172 75 27 173 47 198 40 8 -2 22 -4 33 -4z m-1106 -186 c100 -24 200 -79 279 -154 39 -38 79 -82 88 -98 l18 -30 -68 -16 c-203 -50 -318 -173 -330 -353 -6 -92 10 -150 55 -203 55 -64 101 -83 222 -89 l104 -6 -38 -45 c-118 -142 -288 -222 -475 -223 -107 -1 -174 15 -276 64 -147 72 -264 205 -315 360 -35 107 -35 282 0 388 100 306 418 481 736 405z M2513 2293 c-13 -2 -221 -78 -463 -168 l-440 -163 -108 43 c-141 57 -258 79 -382 72 -92 -6 -199 -29 -269 -59 l-35 -14 -25 50 c-17 32 -42 62 -69 81 l-44 30 -251 3 c-212 3 -257 1 -293 -13 -52 -20 -109 -80 -124 -132 -8 -27 -10 -227 -8 -668 3 -617 3 -631 24 -670 11 -22 40 -53 63 -70 l43 -30 263 -3 c248 -3 266 -2 303 17 42 21 88 70 103 108 10 27 30 29 177 12 156 -17 261 -42 600 -144 390 -117 432 -125 624 -125 198 0 292 20 575 121 399 142 1448 565 1500 605 96 73 125 246 63 368 -27 52 -74 101 -111 116 -23 10 -27 16 -19 30 22 41 31 113 20 165 -21 99 -89 173 -189 202 -70 20 -118 11 -284 -52 -66 -25 -120 -45 -122 -45 -1 0 -5 20 -8 45 -18 125 -116 214 -247 222 -62 3 -77 -1 -315 -91 l-250 -94 -11 47 c-27 118 -107 191 -224 204 -25 3 -55 3 -67 0z m108 -182 c47 -48 38 -116 -21 -146 -45 -23 -459 -175 -477 -175 -18 0 -254 80 -266 90 -11 9 662 258 701 259 25 1 41 -7 63 -28z m811 -55 c48 -29 58 -111 19 -153 -11 -12 -182 -81 -401 -162 l-383 -143 -141 47 c-77 27 -147 51 -155 55 -8 4 109 53 285 118 165 61 389 145 499 187 204 76 230 81 277 51z m-2789 -55 c16 -12 17 -69 17 -624 0 -554 -2 -612 -17 -629 -15 -16 -36 -18 -233 -18 -171 0 -220 3 -236 14 -18 14 -19 34 -22 620 l-2 606 25 26 25 25 214 -3 c162 -2 217 -6 229 -17z m722 -110 c166 -59 859 -302 1075 -376 278 -97 302 -115 301 -227 0 -91 -62 -145 -179 -155 -54 -5 -84 3 -438 121 -209 69 -387 126 -396 126 -8 0 -27 -9 -42 -21 -32 -25 -36 -79 -7 -108 20 -20 675 -239 780 -262 75 -16 195 -7 253 18 25 12 66 40 91 62 40 37 92 59 636 261 326 121 606 220 624 220 49 -1 114 -35 137 -72 28 -43 24 -138 -6 -169 -27 -27 -941 -401 -1309 -536 -401 -147 -460 -162 -645 -170 -169 -7 -249 8 -609 117 -412 124 -575 159 -744 160 l-67 0 2 482 3 482 75 24 c121 38 189 50 290 51 80 1 107 -4 175 -28z m2684 -12 c24 -24 31 -39 31 -70 0 -78 2 -78 -615 -307 l-560 -208 -12 58 c-6 32 -22 76 -34 98 -12 22 -20 42 -18 45 3 2 250 97 550 209 368 138 557 205 586 205 34 1 47 -5 72 -30z" fill-rule="evenodd"/></g></svg>',
  aide:'<svg class="stVectorIcon" viewBox="0 0 479.978439 479.970603" fill="currentColor"><g transform="translate(-16.025216,495.970603) scale(0.100000,-0.100000)"><path d="M321 4943 c-24 -9 -63 -35 -86 -58 -79 -79 -75 -17 -75 -1104 1 -781 3 -973 14 -1004 20 -55 61 -103 114 -134 l47 -28 942 -3 943 -2 0 -1190 c0 -850 3 -1196 11 -1213 20 -44 44 -47 329 -47 285 0 309 3 329 47 8 17 11 363 11 1213 l0 1190 943 2 942 3 47 28 c26 15 59 42 72 60 58 76 56 35 56 1081 0 1083 4 1022 -75 1101 -81 82 130 75 -2329 74 -1958 0 -2196 -2 -2235 -16z m4450 -172 l29 -29 0 -957 0 -957 -29 -29 -29 -29 -2182 0 -2182 0 -29 29 -29 29 0 957 0 957 29 29 29 29 2182 0 2182 0 29 -29z m-2031 -3306 l0 -1145 -180 0 -180 0 0 1145 0 1145 180 0 180 0 0 -1145z M899 4381 l-24 -19 0 -562 0 -562 24 -19 c31 -25 85 -25 111 1 19 19 20 33 20 260 l0 240 225 0 225 0 0 -234 c0 -221 1 -235 21 -260 29 -37 89 -37 118 0 21 26 21 35 21 574 0 539 0 548 -21 574 -16 20 -29 26 -59 26 -30 0 -43 -6 -59 -26 -20 -25 -21 -39 -21 -260 l0 -234 -225 0 -225 0 0 240 c0 227 -1 241 -20 260 -26 26 -80 26 -111 1z M1894 4379 c-18 -20 -19 -44 -19 -580 l0 -558 23 -23 c22 -23 25 -23 281 -23 l259 0 26 24 c34 32 35 79 3 109 -22 20 -34 22 -227 24 l-205 3 -3 183 -2 182 205 0 c205 0 206 0 230 25 16 15 25 36 25 55 0 19 -9 40 -25 55 -24 25 -25 25 -230 25 l-205 0 0 179 0 180 204 3 c200 3 205 3 230 27 34 32 35 79 3 109 -23 21 -30 22 -289 22 -257 0 -265 -1 -284 -21z M2801 4374 c-21 -26 -21 -35 -21 -575 l0 -548 24 -28 24 -28 262 0 262 0 24 28 c29 34 31 66 3 101 l-20 26 -210 0 -209 0 0 499 c0 489 0 499 -21 525 -16 20 -29 26 -59 26 -30 0 -43 -6 -59 -26z M3569 4382 l-24 -20 0 -560 c0 -537 1 -561 19 -581 26 -28 88 -29 116 -1 19 19 20 33 20 259 l0 239 143 4 c138 3 145 4 209 36 123 61 191 169 190 309 0 124 -72 240 -187 301 -49 26 -55 27 -256 30 -192 3 -207 2 -230 -16z m418 -158 c70 -34 113 -129 93 -204 -13 -49 -63 -108 -107 -126 -21 -9 -74 -14 -153 -14 l-120 0 0 180 0 180 126 0 c96 0 134 -4 161 -16z" fill-rule="evenodd"/></g></svg>',
  dispo:'<svg class="stVectorIcon" viewBox="0 0 24 24" style="fill:currentColor;stroke:none;"><path d="M17.5,12 C20.5375661,12 23,14.4624339 23,17.5 C23,20.5375661 20.5375661,23 17.5,23 C14.4624339,23 12,20.5375661 12,17.5 C12,14.4624339 14.4624339,12 17.5,12 Z M12.0222607,13.9993086 C11.3751676,15.0097525 11,16.2110637 11,17.5 C11,19.1303315 11.6002252,20.6204728 12.5917507,21.7614991 C11.7962057,21.9216129 10.9313184,22.0010712 10,22.0010712 C6.57903185,22.0010712 4.05606966,20.9289147 2.51390935,18.7645697 C2.18194679,18.2986691 2.00354153,17.7408416 2.00354153,17.1687745 L2.00354153,16.2487975 C2.00354153,15.0067773 3.0103978,13.999921 4.25241795,13.999921 L12.0222607,13.9993086 Z M14.8535534,17.1464466 C14.6582912,16.9511845 14.3417088,16.9511845 14.1464466,17.1464466 C13.9511845,17.3417088 13.9511845,17.6582912 14.1464466,17.8535534 L16.1464466,19.8535534 C16.3417088,20.0488155 16.6582912,20.0488155 16.8535534,19.8535534 L20.8535534,15.8535534 C21.0488155,15.6582912 21.0488155,15.3417088 20.8535534,15.1464466 C20.6582912,14.9511845 20.3417088,14.9511845 20.1464466,15.1464466 L16.5,18.7928932 L14.8535534,17.1464466 Z M10,2.0046246 C12.7614237,2.0046246 15,4.24320085 15,7.0046246 C15,9.76604835 12.7614237,12.0046246 10,12.0046246 C7.23857625,12.0046246 5,9.76604835 5,7.0046246 C5,4.24320085 7.23857625,2.0046246 10,2.0046246 Z" fill-rule="evenodd"/></svg>'
};
function statusVectorIcon(key){
  const mapped = key==='givehelp' ? 'give_help' : key;
  if(FULL_STATUS_ICONS[mapped])return FULL_STATUS_ICONS[mapped];
  const paths={text:'<path d="M4 4h16v12H8l-4 4V4Z"/><path d="M8 8h8M8 11h5"/>',dispo:'<circle cx="9" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3 19c.5-3 2.5-4.5 6-4.5S14.5 16 15 19M14 14.5c3.5-.5 6 1 7 4.5"/>',aide:'<path d="M12 20V10M8 14l4 4 4-4M5 5h14v5H5z"/><path d="M8 5V3h8v2"/>'};
  return `<svg class="stVectorIcon" viewBox="0 0 24 24" aria-hidden="true">${paths[key]||paths.text}</svg>`;
}
function intentVectorIcon(key){
  return statusVectorIcon(key).replace('<svg ','<svg style="display:inline-block!important;width:18px!important;height:18px!important;min-width:18px!important;min-height:18px!important;flex:0 0 18px!important;visibility:visible!important;opacity:1!important;color:currentColor!important;" ');
}
function openStatusCreate(arg){
  if(!MP?.name)return showToast('❌ Complete your profile first');
  pushModalState();
  let draft=null;
  if(arg&&typeof arg==='object')draft=arg;
  else if(typeof arg==='string')draft={photo:arg};
  selStatusCat=draft?.category||null;selStatusSubject=draft?.subject||null;selStatusGroup=null;
  if(el('stVisibility'))el('stVisibility').value=MP?.statusVisibility||MP?.statusPost?.visibility||localStorage.getItem('statusVisibility')||'anyone';
  statusPhotoUrl=draft?.photo||null;
  forwardedFromDraft=draft?.from||null;
  el('stMsg').value=draft?.message||'';el('stCharCount').textContent=(draft?.message||'').length+' / 100';
  updateStatusCreateTheme();
  if(statusPhotoUrl){el('stPhotoPreview').src=statusPhotoUrl;el('stPhotoPreviewWrap').style.display='block';el('stPhotoEmpty').style.display='none';}
  else{el('stPhotoPreviewWrap').style.display='none';el('stPhotoEmpty').style.display='block';}
  const grid=el('stCatGrid');
  grid.innerHTML=Object.keys(CATS).map(k=>{
    const selCls=k===selStatusCat?' sel':'';
    return `<div class="stCatCard cat-${k}${selCls}" id="stCat_${k}" onclick="selectStatusCat('${k}')"><div class="em">${statusVectorIcon(k)}</div><div class="nm">${catLabel(k)}</div></div>`;
  }).join('');
    renderSubjectPicker('status');
  const myGroups=cachedPosts.filter(p=>p.type==='Group'&&p.uid===CU.uid);
  const grpWrap=el('stGroupSel');
  if(myGroups.length===0){
    grpWrap.innerHTML=`<span style="font-size:12px;color:var(--sub);">Tu n'as pas encore créé de groupe dans le Feed</span>`;
  }else{
    grpWrap.innerHTML=myGroups.map(g=>`<button type="button" class="tag" id="stGrp_${g.id}" onclick="toggleStatusGroup('${g.id}','${e2(g.groupName||'Groupe')}')">${statusVectorIcon('aide')} ${esc(g.groupName||'Groupe')}</button>`).join('');
  }
  updateStatusPreview();
  el('statusCreate').style.display='flex';
}
function closeStatusCreate(){el('statusCreate').style.display='none';applyStatusTheme(el('statusCreate'),'photo');consumeModalState();}
function selectStatusCat(k){
  selStatusCat=k;
  document.querySelectorAll('.stCatCard').forEach(c=>c.classList.remove('sel'));
  el('stCat_'+k).classList.add('sel');
  updateStatusPreview();
  updateStatusCreateTheme();
}
function toggleStatusSubject(s){
  selStatusSubject=selStatusSubject===s?null:s;
  renderSubjectPicker('status');
  updateStatusPreview();
}
function toggleStatusGroup(id,name){
  selStatusGroup=(selStatusGroup&&selStatusGroup.id===id)?null:{id,name};
  document.querySelectorAll('#stGroupSel .tag').forEach(b=>b.classList.remove('sel'));
  if(selStatusGroup){const btn=el('stGrp_'+id);if(btn)btn.classList.add('sel');}
}
async function handleStatusPhoto(e){
  const file=e.target.files?.[0];if(!file)return;
  statusUploading=true;
  el('stPhotoEmpty').innerHTML='<div style="font-size:13px;color:var(--sub);">Envoi en cours...</div>';
  const url=await uploadCloud(file,'image');
  statusUploading=false;
  if(!url){el('stPhotoEmpty').innerHTML=`<div class="stPhotoVector" aria-hidden="true">${statusVectorIcon('photo')}</div><div style="font-weight:700;font-size:14px;color:var(--btnB);">Ajouter une photo</div><div style="font-size:12px;color:var(--sub);margin-top:2px;">Notes, bureau de révision, selfie...</div>`;return;}
  statusPhotoUrl=url;
  forwardedFromDraft=null;
  el('stPhotoPreview').src=url;
  el('stPhotoPreviewWrap').style.display='block';
  el('stPhotoEmpty').style.display='none';
  updateStatusPreview();
  updateStatusCreateTheme();
}
function removeStatusPhoto(){
  statusPhotoUrl=null;
  forwardedFromDraft=null;
  el('stPhotoPreviewWrap').style.display='none';
  el('stPhotoEmpty').style.display='block';
  el('stPhotoEmpty').innerHTML=`<div class="stPhotoVector" aria-hidden="true">${statusVectorIcon('photo')}</div><div style="font-weight:700;font-size:14px;color:var(--btnB);">Ajouter une photo</div><div style="font-size:12px;color:var(--sub);margin-top:2px;">Notes, bureau de révision, selfie...</div>`;
  updateStatusPreview();
  updateStatusCreateTheme();
}
function updateStatusPreview(){
  const p=el('stPreview');if(!p)return;
  if(!selStatusCat&&!statusPhotoUrl){p.innerHTML=`<span style="font-size:12px;color:var(--sub);">${t('st_preview_empty')}</span>`;return;}
  const c=selStatusCat?CATS[selStatusCat]:null;
  const av=statusPhotoUrl?`<img class="stThumb" src="${statusPhotoUrl}">`:(myPho?`<img src="${myPho}">`:`<div class="stFallback">${esc((MP?.name||'?')[0]||'?').toUpperCase()}</div>`);
  const ringCls=selStatusCat?('ring-'+selStatusCat):'ring-photo';
  const desc=c?(`${statusVectorIcon(selStatusCat)} <span>${catLabel(selStatusCat)}${selStatusSubject?' · '+esc(selStatusSubject):''}</span>`):`📷 ${t('st_preview_photo')}`;
  p.innerHTML=`<div class="stRing ${ringCls}" style="width:52px;height:52px;flex-shrink:0;">${av}</div>
    <div style="font-size:12.5px;color:var(--sub);"><b style="color:var(--txt);font-size:14px;display:block;margin-bottom:2px;">${esc(MP?.name||t('st_you'))}</b>${desc}</div>`;
}
async function publishStatus(){
  if(!MP?.name)return showToast(t('st_toast_complete_profile'));
  if(statusUploading)return showToast(t('st_toast_photo_uploading'));
  const msg=v('stMsg');
  if(!statusPhotoUrl){
    if(!selStatusCat)return showToast(t('st_toast_choose_category'));
    if(!msg)return showToast(t('st_toast_write_message'));
  }
  const visibility=el('stVisibility')?.value||'anyone';
  rememberStatusVisibility(visibility);
  const payload={category:selStatusCat||null,message:msg||null,subject:selStatusSubject||null,photo:statusPhotoUrl||null,visibility,forwardedFrom:forwardedFromDraft||null,linkedGroupId:selStatusGroup?.id||null,linkedGroupName:selStatusGroup?.name||null,createdAt:firebase.firestore.FieldValue.serverTimestamp()};
  const col=creatingCategoryColor();
  setDataRefresh(false);
  try{
    const localStatus={...payload,createdAt:Date.now()};
    MP={...MP,statusPost:localStatus,statusVisibility:visibility};
    const me=allUsers.find(u=>u.uid===CU.uid);
    if(me){me.statusPost=localStatus;me.statusVisibility=visibility;}
    renderStatusBar();
    showToast(t('st_toast_published'),col);
    forwardedFromDraft=null;
    closeStatusCreate();
    // Persist after the local UI has updated so publishing never waits on Firestore.
    db.collection('users').doc(CU.uid).update({statusPost:payload,statusVisibility:visibility})
      .catch(e=>showToast('⚠️ Statut non synchronisé: '+(e.message||'Erreur'),col));
  }catch(e){showToast('❌ '+(e.message||'Erreur'));}
}

// ── STATUS VIEW ──
let curStatusUid=null;
function viewStatus(uid){
  const u=allUsers.find(x=>x.uid===uid);
  const sp=activeStatusOf(u);
  if(!sp)return showToast('❌ Statut expiré');
  if(!canViewVisibility(sp,CU,u))return showToast(t('st_not_available'));
  if(el('statusView').style.display!=='flex')pushModalState();
  curStatusUid=uid;
  statusPaused=false;statusHideIndicator();
  el('stVMenu').style.display='none';
  el('stVSeenList').style.display='none';
  const c=sp.category?CATS[sp.category]:null;
  el('stVAvatar').innerHTML=u.photo?`<img src="${u.photo}">`:esc((u.name||'?')[0]||'?').toUpperCase();
  el('stVName').textContent=uid===CU.uid?t('st_you'):(u.name||'?');
  const createdMs=statusMillis(sp.createdAt)||Date.now();
  const mins=Math.max(1,Math.round((Date.now()-createdMs)/60000));
  const ago=mins<60?t('st_time_ago_min').replace('{n}',mins):t('st_time_ago_hour').replace('{n}',Math.round(mins/60));
  const left=Math.max(0,Math.round((createdMs+STATUS_TTL_MS-Date.now())/3600000));
  el('stVTime').textContent=`${ago} · ${t('st_time_remaining').replace('{n}',left)}`;
  if(c){el('stVBadge').style.display='inline-flex';el('stVBadge').innerHTML=`${statusVectorIcon(sp.category)}<span>${catLabel(sp.category)}</span>`;}
  else{el('stVBadge').style.display='none';}
  if(sp.message){el('stVMsg').style.display='block';el('stVMsg').textContent=sp.message;}
  else{el('stVMsg').style.display='none';}
  if(sp.subject){el('stVSubject').style.display='inline-block';el('stVSubject').textContent='📖 '+sp.subject;}
  else{el('stVSubject').style.display='none';}
  if(sp.linkedGroupId){el('stVJoinGroupBtn').style.display='inline-block';el('stVJoinGroupLabel').textContent=t('st_join_prefix')+(sp.linkedGroupName||'');}
  else{el('stVJoinGroupBtn').style.display='none';}
  const view=el('statusView');
  applyStatusTheme(view,statusThemeFor(sp.category,sp.photo,sp.message));
  const zi=statusZoomLayer(),zs=el('stVShade');
  resetZoom(false,false);zoomFrozen=false;
  if(sp.photo){view.style.backgroundImage='none';zi.src=sp.photo;zi.style.display='block';zs.style.display='block';initStatusZoom();}
  else{
    zi.style.display='none';zi.removeAttribute('src');zs.style.display='none';
    const grad={dispo:'#27ae60,#1e8a4c',revision:'#2563eb,#16357a',aide:'#f5730a,#c2570a',givehelp:'#000000,#000000',session:'#7b2ff7,#4b1f99',pause:'#8a93ab,#5c6478',objectif:'#f5b301,#a67c00'}[sp.category]||'#4a5a8f,#16357a';
    view.style.backgroundImage=`linear-gradient(160deg,${grad})`;
    view.style.backgroundSize='';view.style.backgroundPosition='';
  }
  el('stVReplyInput').value='';
  onStatusReplyInput();
  if(!stVFinalizing)resetStatusReplyButton();
  el('statusView').style.display='flex';
  // progress bar: reset then animate to full over STATUS_VIEW_MS, auto-close at end
  clearTimeout(statusAutoCloseTimer);
  statusRemainingMs=STATUS_VIEW_MS;
  const fill=document.querySelector('#stVProgress .stVProgFill');
  fill.style.transition='none';fill.style.width='0%';
  void fill.offsetWidth; // force reflow
  fill.style.transition=`width ${STATUS_VIEW_MS}ms linear`;
  requestAnimationFrame(()=>{fill.style.width='100%';});
  statusAutoCloseTimer=setTimeout(()=>{if(curStatusUid===uid)gotoStatus(1);},STATUS_VIEW_MS);
  // mark as seen (only if viewing someone else's) → ring turns gray after this
  if(uid!==CU.uid&&!(sp.viewedBy||[]).includes(CU.uid)){
    const viewedBy=[...(sp.viewedBy||[]),CU.uid];
    db.collection('users').doc(uid).update({'statusPost.viewedBy':viewedBy}).catch(()=>{});
    u.statusPost.viewedBy=viewedBy; // reflect locally right away
    renderStatusBar();
  }
}
function closeStatusView(preserveHistory=false){clearTimeout(statusAutoCloseTimer);clearTimeout(statusPressTimer);statusPaused=false;statusHideIndicator();resetZoom(false,false);zoomFrozen=false;if(stIsRec)cancelStatusVoice();el('statusView').style.display='none';el('stVMenu').style.display='none';el('stVSeenList').style.display='none';curStatusUid=null;if(!preserveHistory)consumeModalState();}
function toggleStatusMenu(){
  const menu=el('stVMenu');
  if(menu.style.display==='block'){menu.style.display='none';return;}
  clearTimeout(statusAutoCloseTimer);
  const isMine=curStatusUid===CU.uid;
  if(isMine){
    const mine=allUsers.find(u=>u.uid===CU.uid);
    const sp=activeStatusOf(mine);
    const isForward=!!sp?.forwardedFrom;
    menu.innerHTML=`
      <button onclick="showSeenBy()">${t('st_menu_seenby')}</button>
      ${isForward?`<button onclick="showForwardSource()">${t('st_menu_forward')}</button>`:''}
      <button onclick="shareStatus()">${t('st_menu_share')}</button>
      <button onclick="saveStatusMedia()">${t('st_menu_save')}</button>
      <button class="danger" onclick="deleteStatus()">${t('st_menu_delete')}</button>
    `;
  }else{
    menu.innerHTML=`
      <button onclick="forwardStatus()">${t('st_menu_forward')}</button>
      <button onclick="replyToStatus()">${t('st_menu_message')}</button>
      <button onclick="viewStatusProfile()">${t('st_menu_viewprofile')}</button>
      <button onclick="toggleStatusNotif()">${t('st_menu_notif')}</button>
      <button onclick="hideStatusUser()">${t('st_menu_hide')}</button>
      <button class="danger" onclick="reportStatus()">${t('st_menu_report')}</button>
    `;
  }
  menu.style.display='block';
}
function showSeenBy(){
  el('stVMenu').style.display='none';
  const u=allUsers.find(x=>x.uid===curStatusUid);
  const sp=activeStatusOf(u);
  const seenUids=(sp?.viewedBy||[]);
  const list=el('stVSeenList');
  if(seenUids.length===0){
    list.innerHTML=`<div class="stVSeenHdr">${t('st_seen_none')}</div>`;
  }else{
    const rows=seenUids.map(uid=>{
      const su=allUsers.find(x=>x.uid===uid);
      const av=su?.photo?`<img src="${su.photo}">`:esc((su?.name||'?')[0]||'?').toUpperCase();
      return `<div class="stVSeenRow" onclick="openSeenProfile('${uid}')"><div class="stVSeenAv">${av}</div><div class="stVSeenName">${esc(su?.name||'Utilisateur')}</div></div>`;
    }).join('');
    list.innerHTML=`<div class="stVSeenHdr">${t('st_seen_count')} ${seenUids.length}</div>${rows}`;
  }
  list.style.display='block';
}
function openSeenProfile(uid){
  closeStatusView();
  if(typeof openProfile==='function')openProfile(uid);
  else showToast('Profil');
}
function forwardStatus(){
  el('stVMenu').style.display='none';
  const sourceUid=curStatusUid;
  const u=allUsers.find(x=>x.uid===sourceUid);
  const sp=activeStatusOf(u);
  if(!sp)return;
  const draft={
    photo:sp.photo||null,
    message:sp.message||null,
    category:sp.category||null,
    subject:sp.subject||null,
    from:{uid:sourceUid,name:u.name||'Utilisateur'}
  };
  // Keep the existing modal history entry while switching overlays. Calling
  // closeStatusView() normally schedules history.back(), which can immediately
  // close the newly opened composer on Android/PWA browsers.
  closeStatusView(true);
  openStatusCreate(draft);
}
function shareStatus(){
  el('stVMenu').style.display='none';
  const u=allUsers.find(x=>x.uid===curStatusUid);
  const sp=activeStatusOf(u);
  if(!sp)return;
  const text=`${u?.name||'Quelqu\'un'} sur StudyLink: ${sp.message||'a partagé une photo'}`;
  if(navigator.share){navigator.share({title:'StudyLink',text}).catch(()=>{});}
  else if(navigator.clipboard){navigator.clipboard.writeText(text).then(()=>showToast('📋 Copié, prêt à partager')).catch(()=>showToast('❌ Impossible de copier'));}
  else showToast('Partage non supporté sur cet appareil');
}
function showForwardSource(){
  el('stVMenu').style.display='none';
  const mine=allUsers.find(u=>u.uid===CU.uid);
  const sp=activeStatusOf(mine);
  if(sp?.forwardedFrom)showToast('Transféré depuis un autre statut');
}
function saveStatusMedia(){
  const u=allUsers.find(x=>x.uid===curStatusUid);
  const sp=activeStatusOf(u);
  el('stVMenu').style.display='none';
  if(!sp?.photo){showToast('Rien à enregistrer, statut texte seul');return;}
  const a=document.createElement('a');
  a.href=sp.photo;
  a.download='studylink-statut-'+Date.now()+'.jpg';
  a.target='_blank';
  a.rel='noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
async function deleteStatus(){
  el('stVMenu').style.display='none';
  if(!confirm(t('st_confirm_delete')))return;
  const col=viewingCategoryColor();
  try{await db.collection('users').doc(CU.uid).update({statusPost:firebase.firestore.FieldValue.delete()});closeStatusView();showToast(t('st_toast_deleted'),col);}
  catch(e){showToast('❌ '+(e.message||'Erreur'));}
}
function viewStatusProfile(){
  el('stVMenu').style.display='none';
  const uid=curStatusUid;
  const profileUser=allUsers.find(x=>x.uid===uid);
  closeStatusView(true);
  if(!uid||!profileUser){showToast('Profil introuvable');return;}
  // Wait one frame so the status viewer is fully hidden before opening the profile.
  setTimeout(()=>openProfile(uid,profileUser),0);
}
function toggleStatusNotif(){
  el('stVMenu').style.display='none';
  const u=allUsers.find(x=>x.uid===curStatusUid);
  const col=viewingCategoryColor();
  if(confirm(t('st_confirm_notif').replace('{name}',u?.name||'cet utilisateur'))){
    showToast(t('st_toast_notif_on'),col);
  }
}
function hideStatusUser(){
  el('stVMenu').style.display='none';
  const u=allUsers.find(x=>x.uid===curStatusUid);
  const col=viewingCategoryColor();
  if(confirm(t('st_confirm_hide').replace('{name}',u?.name||'cet utilisateur'))){
    let hidden=JSON.parse(localStorage.getItem('hiddenStatusUids')||'[]');
    if(!hidden.includes(curStatusUid))hidden.push(curStatusUid);
    localStorage.setItem('hiddenStatusUids',JSON.stringify(hidden));
    closeStatusView();renderStatusBar();showToast(t('st_toast_hidden'),col);
  }
}
function reportStatus(){
  el('stVMenu').style.display='none';
  const col=viewingCategoryColor();
  if(confirm('Signaler ce statut pour contenu inapproprié ?')){
    showToast(t('st_toast_reported'),col);
  }
}
async function sendQuickStatusReply(toUid,text){
  const cid=getCID(CU.uid,toUid);const t=messageTime();
  const md={type:'text',text,senderUid:CU.uid,senderName:MP?.name||'',time:t,seen:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()};
  try{
    await db.collection('chats').doc(cid).collection('messages').add(md);
    await recordPrivateSend(cid,toUid,text);
    return true;
  }catch(e){showToast('Erreur: '+(e.message||''));return false;}
}
function resetStatusReplyButton(){
  stIsRec=false;stVStartAt=0;clearInterval(stvInt);stvInt=null;stopWave('stVReplyWave');
  try{stmr?.stream?.getTracks?.().forEach(track=>track.stop());}catch(e){}
  stmr=null;stvCh=[];stvSec=0;stVoiceSending=false;stVFinalizing=false;recStatusUid=null;
  const btn=el('stVReplyBtn');
  btn?.classList.remove('voice-pending','rec','voice-locked');
  if(btn)btn.style.background='';
  const float=el('stVReplyFloat');if(float){float.classList.remove('is-visible');float.style.setProperty('--voice-float-y','0px');}
  setMicIcon('stVReplyIcon');
  const bar=el('stVReplyBar');if(bar)bar.style.display='none';
  const timer=el('stVReplyTimer');if(timer)timer.textContent='0:00';
}
function restartStatusReplyTimer(){
  clearTimeout(statusAutoCloseTimer);
  const uid=curStatusUid;
  if(!uid||el('statusView')?.style.display==='none')return;
  statusAutoCloseTimer=setTimeout(()=>{if(curStatusUid===uid)gotoStatus(1);},STATUS_VIEW_MS);
}
function onStatusReplyInput(){
  if(stIsRec)return;
  const inp=el('stVReplyInput'),hasText=!!inp?.value.trim();
  if(hasText)setSendIcon('stVReplyIcon');
  else setMicIcon('stVReplyIcon');
}
function smartStatusReply(){
  if(stIsRec){stopAndSendStatusVoice();return;}
  if(stVFinalizing){showToast('⏳ Finalisation du vocal en cours…');return;}
  if(el('stVReplyInput')?.value.trim()){sendStatusReply();return;}
  startStatusVoice();
}
function bindStatusVoiceSafety(stream){
  const track=stream?.getAudioTracks?.()[0];
  if(track)track.addEventListener('ended',()=>{
    if(!stIsRec)return;
    resetStatusReplyButton();
    showToast('🎙️ Android a interrompu le microphone. Vérifiez Chrome puis réessayez.');
  },{once:true});
  return track;
}
async function startStatusVoice(fromGesture=false){
  if(stVFinalizing||stIsRec)return;
  const toUid=curStatusUid;
  if(!toUid||toUid===CU?.uid)return showToast('Tu ne peux pas répondre à ton propre statut');
  if(!navigator.mediaDevices||!window.MediaRecorder){showToast('🎙️ Microphone non supporté. Utilisez Chrome.');return;}
  clearTimeout(statusAutoCloseTimer);
  recStatusUid=toUid;
  try{
    if(!fromGesture)pulseHaptic(55,el('stVReplyBtn'));
    const stream=await getVoiceStream();
    if(el('statusView')?.style.display==='none'||curStatusUid!==toUid){try{stream.getTracks().forEach(track=>track.stop());}catch(e){}recStatusUid=null;return;}
    bindStatusVoiceSafety(stream);
    const opts=MediaRecorder.isTypeSupported('audio/webm;codecs=opus')?{mimeType:'audio/webm;codecs=opus'}:{};
    stmr=new MediaRecorder(stream,opts);stvCh=[];
    stmr.onerror=e=>{console.error('Status voice recorder error:',e.error||e);resetStatusReplyButton();showToast('🎙️ Erreur du microphone. Réessayez.');};
    stmr.ondataavailable=e=>{if(e.data?.size>0)stvCh.push(e.data);};
    stmr.start(200);stIsRec=true;stvSec=0;stVStartAt=Date.now();
    void keepVoiceScreenOn();
    const btn=el('stVReplyBtn');btn?.classList.remove('voice-pending');btn?.classList.add('rec');
    const float=el('stVReplyFloat');if(float){float.classList.remove('is-visible');float.style.setProperty('--voice-float-y','0px');}
    if(btn)btn.style.background='';
    setSendIcon('stVReplyIcon');
    const bar=el('stVReplyBar');if(bar)bar.style.display='flex';
    drawBars('stVReplyWave',()=>stIsRec,'#fff');
    const refresh=()=>{stvSec=Math.max(0,Math.floor((Date.now()-stVStartAt)/1000));const mm=Math.floor(stvSec/60),ss=stvSec%60;const timer=el('stVReplyTimer');if(timer)timer.textContent=mm+':'+(ss<10?'0':'')+ss;};
    refresh();stvInt=setInterval(refresh,250);
  }catch(err){
    resetStatusReplyButton();
    const denied=err.name==='NotAllowedError'||err.name==='MicPermissionDenied';
    showToast(denied?'🎙️ Microphone bloqué. Ouvrez le cadenas de Chrome, choisissez Autoriser, puis revenez ici.':'🎙️ '+err.message);
    restartStatusReplyTimer();
  }
}
async function stopAndSendStatusVoice(){
  const recorder=stmr,toUid=recStatusUid||curStatusUid;
  if(!recorder||!stIsRec||stVFinalizing)return;
  stVFinalizing=true;stVoiceSending=true;stIsRec=false;
  clearTimeout(statusAutoCloseTimer);clearInterval(stvInt);stvInt=null;stopWave('stVReplyWave');
  const elapsed=Date.now()-(stVStartAt||Date.now()),dur=Math.max(stvSec,Math.floor(Math.max(0,elapsed)/1000));
  if(elapsed<350)await new Promise(resolve=>setTimeout(resolve,350-elapsed));
  const btn=el('stVReplyBtn');btn?.classList.remove('rec','voice-pending');if(btn)btn.style.background='';setMicIcon('stVReplyIcon');
  const bar=el('stVReplyBar');if(bar)bar.style.display='none';
  const timer=el('stVReplyTimer');if(timer)timer.textContent='0:00';
  let chunks=[];try{chunks=await collectRecorderChunks(recorder,stvCh);}catch(e){console.error('Status voice finalize error:',e);}
  try{recorder.stream.getTracks().forEach(t=>t.stop());}catch(e){}
  void releaseVoiceScreen();recorder.ondataavailable=null;recorder.onstop=null;
  stvCh=[];stvSec=0;stmr=null;stVStartAt=0;
  if(!chunks.length||!toUid||toUid===CU?.uid){stVoiceSending=false;stVFinalizing=false;recStatusUid=null;showToast('⚠️ Rien n’a été enregistré.',viewingCategoryColor());restartStatusReplyTimer();return;}
  const file=voiceFileFromChunks(chunks),mm=Math.floor(dur/60),ss=dur%60,cid=getCID(CU.uid,toUid),t=messageTime();
  let msgRef=null,uploadCommitted=false;
  try{
    msgRef=await db.collection('chats').doc(cid).collection('messages').add({type:'voice',data:'',dur:mm+':'+(ss<10?'0':'')+ss,senderUid:CU.uid,senderName:MP?.name||'',time:t,seen:false,status:'sending',createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    let url=await uploadCloud(file,'audio'),fallbackError='';
    if(!url){try{const storageUrl=await uploadVoiceToFirebase(file);if(storageUrl){await msgRef.update({data:storageUrl,status:'sent',storage:'firebase-storage'});url=storageUrl;uploadCommitted=true;}}catch(e){fallbackError=e?.message||'Firebase Storage upload failed';}}
    if(!url){try{const alt=await uploadToFirebaseStorage(file,'status-voices');if(alt?.url){await msgRef.update({data:alt.url,status:'sent',storage:alt.storage});url=alt.url;uploadCommitted=true;}}catch(e){fallbackError=e?.message||fallbackError||'Firebase Storage fallback failed';}}
    if(!url){const inlineUrl=await readVoiceAsDataUrl(file);if(inlineUrl){try{await msgRef.update({data:inlineUrl,status:'sent',storage:'firestore-inline'});url=inlineUrl;uploadCommitted=true;}catch(e){fallbackError=e?.message||'Inline voice fallback failed';}}}
    if(!url){await msgRef.update({status:'failed',error:[uploadCloud.lastError,fallbackError].filter(Boolean).join(' · ')||'Audio upload failed'}).catch(()=>{});showToast('⚠️ L’audio n’a pas pu être envoyé. Réessayez.',viewingCategoryColor());stVoiceSending=false;stVFinalizing=false;recStatusUid=null;restartStatusReplyTimer();return;}
    if(!uploadCommitted){await msgRef.update({data:url,status:'sent'});uploadCommitted=true;}
    await recordPrivateSend(cid,toUid,'__voice__',{lastVoiceDur:mm+':'+(ss<10?'0':'')+ss});
    showToast(t('st_toast_audio_sent'),viewingCategoryColor());
  }catch(err){console.error('Status voice send error:',err);if(msgRef&&!uploadCommitted)await msgRef.update({status:'failed',error:err?.message||'Status voice send failed'}).catch(()=>{});showToast('⚠️ Envoi vocal impossible. Réessayez.',viewingCategoryColor());}
  stVoiceSending=false;stVFinalizing=false;recStatusUid=null;restartStatusReplyTimer();
}
function cancelStatusVoice(){
  if(stmr&&stIsRec){try{stmr.ondataavailable=null;stmr.onstop=null;stmr.stop();}catch(e){}try{stmr.stream.getTracks().forEach(t=>t.stop());}catch(e){}}
  resetStatusReplyButton();restartStatusReplyTimer();
}
async function sendStatusReply(){
  const inp=el('stVReplyInput');
  const text=inp.value.trim();
  if(!text||!curStatusUid)return;
  if(curStatusUid===CU.uid)return showToast('Tu ne peux pas te répondre à toi-même');
  inp.value='';onStatusReplyInput();
  const ok=await sendQuickStatusReply(curStatusUid,text);
  if(ok){showToast(t('st_toast_msg_sent'),viewingCategoryColor());restartStatusReplyTimer();}
}
function replyToStatus(){
  el('stVMenu').style.display='none';
  const uid=curStatusUid;
  const u=allUsers.find(x=>x.uid===uid);
  closeStatusView(true);
  openChat(u?.name||'',uid);
}

// ── STATUS PHOTO ZOOM ──
// Two fingers zoom the photo (mouse wheel on a computer), one finger moves it while zoomed, a tap zooms back out.
// The status timer waits while the photo is zoomed. Text statuses are not affected.
let zoomScale=1,zoomX=0,zoomY=0,zoomFrozen=false,zoomPinch=null,zoomPan=null,zoomMulti=false;
const zoomPtrs=new Map();
function statusZoomLayer(){
  const view=el('statusView');
  let img=el('stVZoomImg');
  if(!img){
    img=document.createElement('img');img.id='stVZoomImg';img.alt='';img.draggable=false;
    const shade=document.createElement('div');shade.id='stVShade';
    view.insertBefore(shade,view.firstChild);view.insertBefore(img,view.firstChild);
  }
  return img;
}
function zoomIsOn(){return el('stVZoomImg')?.style.display==='block';}
function zoomApply(){const img=el('stVZoomImg');if(img)img.style.transform=`translate(${zoomX}px,${zoomY}px) scale(${zoomScale})`;}
function zoomClamp(){
  const mx=(zoomScale-1)*(window.innerWidth||1)/2,my=(zoomScale-1)*(window.innerHeight||1)/2;
  zoomX=Math.max(-mx,Math.min(mx,zoomX));zoomY=Math.max(-my,Math.min(my,zoomY));
}
function resetZoom(animate,resume){
  const img=el('stVZoomImg');
  zoomPtrs.clear();zoomPinch=null;zoomPan=null;
  zoomScale=1;zoomX=0;zoomY=0;
  if(img){img.style.transition=animate?'transform .2s ease':'none';zoomApply();}
  if(zoomFrozen){zoomFrozen=false;if(resume)statusResumeProgress();}
}
function zoomDist(){const p=[...zoomPtrs.values()];return Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)||1;}
function zoomMid(){const p=[...zoomPtrs.values()];return {x:(p[0].x+p[1].x)/2,y:(p[0].y+p[1].y)/2};}
function initStatusZoom(){
  if(window._statusZoomBound)return;window._statusZoomBound=true;
  const view=el('statusView');
  view.addEventListener('pointerdown',e=>{
    if(!zoomIsOn()||statusIgnoreTarget(e.target))return;
    zoomPtrs.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:Date.now()});
    if(zoomPtrs.size===2){
      zoomMulti=true;
      clearTimeout(statusPressTimer);statusPress=null;      // a second finger means zoom, not tap / hold
      const m=zoomMid();
      zoomPinch={d:zoomDist(),s:zoomScale,mx:m.x,my:m.y,x:zoomX,y:zoomY};zoomPan=null;
      if(!zoomFrozen){statusFreezeProgress();zoomFrozen=true;}
    }else if(zoomPtrs.size===1&&zoomScale>1.02){
      clearTimeout(statusPressTimer);statusPress=null;      // moving a zoomed photo must not change status
      zoomPan={x:e.clientX,y:e.clientY,zx:zoomX,zy:zoomY};
    }
  });
  view.addEventListener('pointermove',e=>{
    const p=zoomPtrs.get(e.pointerId);if(!p)return;
    p.x=e.clientX;p.y=e.clientY;
    const img=el('stVZoomImg');if(!img)return;
    if(zoomPtrs.size>=2&&zoomPinch){
      const m=zoomMid();
      zoomScale=Math.max(1,Math.min(5,zoomPinch.s*zoomDist()/zoomPinch.d));
      zoomX=zoomPinch.x+(m.x-zoomPinch.mx);zoomY=zoomPinch.y+(m.y-zoomPinch.my);
      zoomClamp();img.style.transition='none';zoomApply();e.preventDefault();
    }else if(zoomPan&&zoomScale>1.02){
      zoomX=zoomPan.zx+(e.clientX-zoomPan.x);zoomY=zoomPan.zy+(e.clientY-zoomPan.y);
      zoomClamp();img.style.transition='none';zoomApply();
    }
  },{passive:false});
  const endZoomPointer=e=>{
    const p=zoomPtrs.get(e.pointerId);if(!p)return;
    zoomPtrs.delete(e.pointerId);
    const moved=Math.hypot(p.x-p.x0,p.y-p.y0);
    if(zoomPtrs.size<2)zoomPinch=null;
    if(zoomPtrs.size===1){const r=[...zoomPtrs.values()][0];zoomPan={x:r.x,y:r.y,zx:zoomX,zy:zoomY};}
    if(zoomPtrs.size===0){
      zoomPan=null;
      if(zoomScale<=1.05)resetZoom(true,true);                                   // pinched back to normal size
      else if(!zoomMulti&&moved<8&&Date.now()-p.t<300&&e.type==='pointerup')resetZoom(true,true); // a single quick tap zooms out
      zoomMulti=false;
    }
  };
  view.addEventListener('pointerup',endZoomPointer);
  view.addEventListener('pointercancel',endZoomPointer);
  view.addEventListener('wheel',e=>{
    if(!zoomIsOn()||statusIgnoreTarget(e.target))return;
    e.preventDefault();
    zoomScale=Math.max(1,Math.min(5,zoomScale*(e.deltaY<0?1.12:0.89)));
    if(zoomScale<=1.02){resetZoom(true,true);return;}
    if(!zoomFrozen){statusFreezeProgress();zoomFrozen=true;}
    zoomClamp();const img=el('stVZoomImg');img.style.transition='none';zoomApply();
  },{passive:false});
}

// ── STATUS VIEWER GESTURES ──
// tap on the right  -> next status          tap on the left -> previous status
// swipe left/right  -> next / previous
// press and hold    -> pauses while held (a tap in the middle does nothing)
let statusPaused=false,statusPressTimer=null,statusPress=null;
function statusIgnoreTarget(t){return !!t.closest('.stVBottom, .stVTop, .stVMenu, .stVSeenList, button, input, textarea, a');}
function statusFreezeProgress(){
  clearTimeout(statusAutoCloseTimer);
  const fill=document.querySelector('#stVProgress .stVProgFill');
  const track=fill.parentElement;
  const fraction=Math.min(1,(parseFloat(getComputedStyle(fill).width)||0)/(track.offsetWidth||1));
  statusRemainingMs=Math.max(0,STATUS_VIEW_MS*(1-fraction));
  fill.style.transition='none';
  fill.style.width=(fraction*100)+'%';
}
function statusResumeProgress(){
  if(statusRemainingMs<=0){gotoStatus(1);return;}
  const fill=document.querySelector('#stVProgress .stVProgFill');
  void fill.offsetWidth;
  fill.style.transition=`width ${statusRemainingMs}ms linear`;
  requestAnimationFrame(()=>{fill.style.width='100%';});
  const uidAtResume=curStatusUid;
  statusAutoCloseTimer=setTimeout(()=>{if(curStatusUid===uidAtResume)gotoStatus(1);},statusRemainingMs);
}
function statusShowIndicator(){
  let ind=document.getElementById('stVPauseInd');
  if(!ind){
    ind=document.createElement('div');ind.id='stVPauseInd';
    ind.innerHTML='<svg viewBox="0 0 24 24" width="34" height="34" fill="#fff"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>';
    el('statusView').appendChild(ind);
  }
  ind.style.display='flex';
}
function statusHideIndicator(){const ind=document.getElementById('stVPauseInd');if(ind)ind.style.display='none';}
function statusPlaylist(){
  // same order as the strip: my own status first, then the others, newest first
  const hidden=JSON.parse(localStorage.getItem('hiddenStatusUids')||'[]');
  const list=[];
  const mine=allUsers.find(u=>u.uid===CU.uid);
  if(activeStatusOf(mine))list.push(CU.uid);
  allUsers.filter(u=>u.uid!==CU.uid&&!hidden.includes(u.uid)&&activeStatusOf(u)&&canViewVisibility(u.statusPost,CU,u))
    .sort((x,y)=>(statusMillis(y.statusPost.createdAt)||0)-(statusMillis(x.statusPost.createdAt)||0))
    .forEach(u=>list.push(u.uid));
  return list;
}
function gotoStatus(delta){
  if(!curStatusUid)return;
  const list=statusPlaylist();
  const i=list.indexOf(curStatusUid);
  if(i<0){closeStatusView();return;}
  const j=i+delta;
  if(j>=list.length){closeStatusView();return;}      // after the last one the viewer closes
  if(j<0){viewStatus(curStatusUid);return;}          // before the first one: start this one again
  viewStatus(list[j]);
}
function statusPressStart(e){
  if(statusIgnoreTarget(e.target))return;
  if(el('stVMenu')?.style.display==='block'||el('stVSeenList')?.style.display==='block')return;
  statusPress={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,held:false,wasPaused:statusPaused};
  clearTimeout(statusPressTimer);
  statusPressTimer=setTimeout(()=>{
    // long press: pause only while the finger is down
    if(statusPress&&!statusPaused){statusPress.held=true;statusFreezeProgress();}
  },260);
}
document.addEventListener('pointermove',e=>{if(statusPress){statusPress.lx=e.clientX;statusPress.ly=e.clientY;}},{passive:true});
function statusPressEnd(e){
  clearTimeout(statusPressTimer);
  const p=statusPress;statusPress=null;
  if(!p)return;
  const x=(e&&e.type!=='pointercancel'&&e.clientX!==undefined)?e.clientX:p.lx;
  const dx=x-p.x,dy=(e&&e.clientY!==undefined&&e.type!=='pointercancel'?e.clientY:p.ly)-p.y;
  if(p.held){                                          // end of a long press: carry on
    statusHideIndicator();
    if(!statusPaused)statusResumeProgress();
    return;
  }
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){  // swipe by hand
    gotoStatus(dx<0?1:-1);
    return;
  }
  if(Math.abs(dx)>12||Math.abs(dy)>12)return;          // a drag that is not a swipe
  const w=window.innerWidth||1,ratio=x/w;
  if(ratio>0.7)gotoStatus(1);
  else if(ratio<0.3)gotoStatus(-1);
  // a simple tap in the middle does nothing; only a long press pauses
}
function statusRingOutlineClass(uid){
  if(!CU||!uid||uid===CU.uid)return '';
  const u=allUsers.find(x=>x.uid===uid);
  const sp=activeStatusOf(u);
  if(!sp)return '';
  if((sp.viewedBy||[]).includes(CU.uid))return '';
  return sp.category?('ring-outline-'+sp.category):'ring-outline-photo';
}
function joinStatusGroup(){
  const u=allUsers.find(x=>x.uid===curStatusUid);
  const sp=activeStatusOf(u);
  if(!sp?.linkedGroupId)return;
  const gid=sp.linkedGroupId,gname=sp.linkedGroupName;
  closeStatusView();
  if(typeof handleGroupAccess==='function')handleGroupAccess(gid,gname);
  else showToast(t('group_not_found'));
}

// ── FIND ──
// ── FIND: top-level Students / Groups / Library ──
let findTop='students';
function switchFindTop(tab,el2){
  findTop=tab;
  document.querySelectorAll('#findTopTabs .stab').forEach(b=>{b.classList.remove('on');b.classList.remove('on-grp');});
  el2.classList.add(tab==='groups'?'on-grp':'on');
  el('findPanelStudents').style.display=tab==='students'?'block':'none';
  el('findPanelInvites').style.display=tab==='invites'?'block':'none';
  el('findPanelGroups').style.display=tab==='groups'?'block':'none';
  el('findPanelLibrary').style.display=tab==='library'?'block':'none';
  if(tab==='students')renderFindInvites();
  if(tab==='invites')renderFindInvites();
  if(tab==='groups')renderFindGroups();
  if(tab==='library')renderFindLibrary();
}
async function renderFindGroups(q=""){
  const f=el('findGroupsL');
  f.innerHTML=`<p style='text-align:center;color:#888;'>${t('find_loading_groups')}</p>`;
  let snap;
  try{snap=await db.collection('groups').limit(200).get();}
  catch(e){f.innerHTML=`<p style='text-align:center;color:#888;'>${t('find_groups_error')}</p>`;return;}
  let groups=snap.docs.map(d=>({id:d.id,...d.data()}));
  groups.sort((a,b)=>(b.createdAt?.toMillis?.()||0)-(a.createdAt?.toMillis?.()||0));
  if(q){const s=q.toLowerCase();groups=groups.filter(g=>(g.name||'').toLowerCase().includes(s));}
  const myGroups=groups.filter(g=>isGroupAdmin(g,CU?.uid));
  const otherGroups=groups.filter(g=>!isGroupAdmin(g,CU?.uid));
  if(!groups.length){f.innerHTML=`<p style='text-align:center;color:#888;'>${t('find_no_groups')}</p>`;return;}
  let html='';
  if(myGroups.length){
    html+=`<p style="font-weight:bold;font-size:13px;margin:6px 0;">${t('find_my_groups')}</p>`;
    myGroups.forEach(g=>{html+=groupCardHtml(g,true);});
  }
  if(otherGroups.length){
    html+=`<p style="font-weight:bold;font-size:13px;margin:14px 0 6px;">${t('find_discover_groups')}</p>`;
    otherGroups.forEach(g=>{html+=groupCardHtml(g,false);});
  }
  f.innerHTML=html;
}
const RULE_ICONS={anyone:'globe',country:'pin',university:'cap',major:'book'};
function normalizeGroupRules(g){
  // Backward compatibility: legacy groups only had a single `accessRule` field.
  if(g.whoCanJoin!==undefined)return{whoCanJoin:g.whoCanJoin,howCanJoin:g.howCanJoin||'direct'};
  if(g.accessRule==='request')return{whoCanJoin:'anyone',howCanJoin:'request'};
  return{whoCanJoin:g.accessRule||'anyone',howCanJoin:'direct'};
}
function accessRuleLabel(rule){
  return {anyone:t('rule_anyone'),country:t('rule_country'),university:t('rule_university'),major:t('rule_major')}[rule]||t('rule_anyone');
}
function groupRuleBadgesHtml(g){
  const{whoCanJoin,howCanJoin}=normalizeGroupRules(g);
  let html=`<span class="ruleBadge">${ic(RULE_ICONS[whoCanJoin]||'globe')} ${accessRuleLabel(whoCanJoin)}</span>`;
  if(howCanJoin==='request')html+=`<span class="ruleBadge">${ic('lock')} ${t('rule_request')}</span>`;
  return html;
}
function groupCardHtml(g,isMine){
  const post=cachedPosts.find(p=>p.id===g.id);
  const desc=post?.text||'';
  const{whoCanJoin,howCanJoin}=normalizeGroupRules(g);
  const isMember=(g.members||[]).includes(CU?.uid);
  const isPending=(g.pendingRequests||[]).includes(CU?.uid);
  let actionLabel=t('home_join_group'),actionCls='o';
  if(isMine)actionLabel=t('find_manage_group');
  else if(isMember)actionLabel=t('group_open');
  else if(isPending)actionLabel=howCanJoin==='request'?t('group_request_sent_btn'):t('pending');
  else if(howCanJoin==='request')actionLabel=t('group_request_to_join');
  return `<div class="card">
    <b style="color:var(--btnB);font-size:14px;">${g.photo?`<img src="${g.photo}" style="width:28px;height:28px;border-radius:50%;object-fit:cover;vertical-align:middle;">`:ic('house','1.15em','#e67e22')} ${esc(g.name||'Group')}</b>
    <div style="margin-top:4px;">${groupRuleBadgesHtml(g)}</div>
    <p style="font-size:13px;margin:6px 0;">${esc(desc)}</p>
    <button class="btn ${isMember||isMine?'grp-open':actionCls}" style="width:100%;" ${isPending&&!isMine?'disabled':''} onclick="${isMine?`openManageGroup('${g.id}')`:`handleGroupAccess('${g.id}','${e2(g.name||'Group')}')`}">${actionLabel}</button>
  </div>`;
}
// One quiet retry before surfacing a "temporarily unavailable" toast — smooths over
// the brief reconnect gap right after a network blip instead of failing immediately.
async function fetchDocWithRetry(ref,attempts=2,delayMs=900){
  let lastErr;
  for(let i=0;i<attempts;i++){
    try{return await ref.get();}
    catch(e){lastErr=e;if(i<attempts-1)await new Promise(r=>setTimeout(r,delayMs));}
  }
  throw lastErr;
}
async function handleGroupAccess(postId,name){
  setDataRefresh(true);
  showOv(true);
  let gs;
  try{gs=await fetchDocWithRetry(db.collection('groups').doc(postId));}catch(e){showOv(false);showToast(t('group_unavailable'));setTimeout(()=>setDataRefresh(false),260);return;}
  if(!gs.exists){showOv(false);showToast(t('group_not_found'));setTimeout(()=>setDataRefresh(false),260);return;}
  const g=gs.data();
  const{whoCanJoin,howCanJoin}=normalizeGroupRules(g);
  if((g.members||[]).includes(CU.uid)){showOv(false);openGroup(postId,name);setTimeout(()=>setDataRefresh(false),260);return;}
  if((g.blockedUsers||[]).includes(CU.uid)){showOv(false);showToast(t('group_blocked_generic'));setTimeout(()=>setDataRefresh(false),260);return;}
  let eligible=true;
  if(whoCanJoin==='country')eligible=(MP?.country||'')===g.creatorCountry;
  else if(whoCanJoin==='university')eligible=(MP?.uni||'')===g.creatorUni;
  else if(whoCanJoin==='major')eligible=(MP?.course||'')===g.creatorCourse;
  if(!eligible){
    showOv(false);
    const reason={country:t('group_refused_country'),university:t('group_refused_university'),major:t('group_refused_major')}[whoCanJoin]||t('group_refused_generic');
    showToast(reason);
    setTimeout(()=>setDataRefresh(false),260);return;
  }
  if(howCanJoin==='request'){
    if((g.pendingRequests||[]).includes(CU.uid)){showOv(false);showToast(t('group_still_pending'));setTimeout(()=>setDataRefresh(false),260);return;}
    try{
      const batch=db.batch();
      batch.update(db.collection('groups').doc(postId),{pendingRequests:firebase.firestore.FieldValue.arrayUnion(CU.uid)});
      queueJoinRequestNotifications(batch,postId,g,name);
      await batch.commit();
      myPendingJoinGroupIds.add(postId);
      if(el('Phome')?.style.display!=='none')renderHome(cachedPosts,_feedShown);
      showToast(t('group_request_sent'));
    }catch(e){showToast('❌ '+e.message);}
    showOv(false);setTimeout(()=>setDataRefresh(false),260);return;
  }
  try{await db.collection('groups').doc(postId).update({members:firebase.firestore.FieldValue.arrayUnion(CU.uid)});}
  catch(e){showOv(false);showToast('❌ '+e.message);setTimeout(()=>setDataRefresh(false),260);return;}
  showOv(false);
  openGroup(postId,name);
  setTimeout(()=>setDataRefresh(false),260);
}
function queueJoinRequestNotifications(batch,groupId,g,fallbackName){
  const groupName=g.name||fallbackName||'';
  const recipients=[...new Set([g.ownerUid||g.creatorUid,...(g.admins||[])])].filter(uid=>canInviteToGroup(g,uid));
  recipients.forEach(toUid=>batch.set(db.collection('notifications').doc(`joinreq_${groupId}_${CU.uid}_${toUid}`),{
    toUid,kind:'groupJoinRequest',groupId,groupName,
    requesterUid:CU.uid,requesterName:MP?.name||'',requesterPhoto:myPho||'',requesterCountry:MP?.country||'',requesterUni:MP?.uni||'',requesterCourse:MP?.course||'',courseSubject:g.courseSubject||'',
    state:'pending',read:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()
  }));
  batch.set(db.collection('notifications').doc(`joinstatus_${groupId}_${CU.uid}`),{
    toUid:CU.uid,kind:'groupJoinStatus',groupId,groupName,state:'pending',read:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()
  });
}
async function requestJoinAgain(groupId,groupName){
  await handleGroupAccess(groupId,groupName);
}
let libraryView={level:'categories',category:null};
function renderFindLibrary(){
  libraryView={level:'categories',category:null};
  renderLibraryView();
}
function renderLibraryView(){
  const crumb=el('libraryBreadcrumb');
  const l=el('findLibraryL');
  if(libraryView.level==='categories'){
    crumb.style.display='none';
    const cats=Object.keys(SUBJECT_CATEGORIES);
    l.innerHTML=cats.map(k=>{
      const c=SUBJECT_CATEGORIES[k];
      const name=appLang==='fr'?c.fr:c.en;
      return `<div class="card" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;" onclick="openLibraryCategory('${k}')">
        <b style="color:var(--btnB);font-size:14px;display:inline-flex;align-items:center;gap:8px;">${ic('folder','1.25em','#e67e22')} ${esc(name)}</b>
        <span style="color:var(--sub);font-size:12px;">${c.items.length} ${t('library_courses_count')} ›</span>
      </div>`;
    }).join('');
  }else if(libraryView.level==='courses'){
    const c=SUBJECT_CATEGORIES[libraryView.category];
    const name=appLang==='fr'?c.fr:c.en;
    crumb.style.display='flex';
    crumb.innerHTML=`<button onclick="backToLibraryCategories()" style="background:none;border:none;color:var(--btnB);font-weight:bold;font-size:13px;cursor:pointer;display:flex;align-items:center;gap:4px;">← ${t('library_all_categories')}</button><span style="margin:0 6px;color:var(--sub);">/</span><b style="font-size:13px;">${esc(name)}</b>`;
    l.innerHTML=c.items.map(course=>`<div class="card" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;" onclick="openLibraryCourse('${e2(course)}')">
      <b style="color:var(--btnB);font-size:14px;display:inline-flex;align-items:center;gap:8px;">${ic('book','1.25em')} ${esc(course)}</b>
      <span style="color:var(--sub);font-size:12px;">›</span>
    </div>`).join('');
  }else if(libraryView.level==='course'){
    const c=SUBJECT_CATEGORIES[libraryView.category];
    const catName=appLang==='fr'?c.fr:c.en;
    crumb.style.display='flex';crumb.style.flexWrap='wrap';
    crumb.innerHTML=`<button onclick="backToLibraryCategories()" style="background:none;border:none;color:var(--btnB);font-weight:bold;font-size:13px;cursor:pointer;">${t('library_all_categories')}</button><span style="margin:0 6px;color:var(--sub);">/</span><button onclick="openLibraryCategory('${libraryView.category}')" style="background:none;border:none;color:var(--btnB);font-weight:bold;font-size:13px;cursor:pointer;">${esc(catName)}</button><span style="margin:0 6px;color:var(--sub);">/</span><b style="font-size:13px;">${esc(libraryView.course)}</b>`;
    l.innerHTML=`<p style='text-align:center;color:#888;padding:24px;'>${t('library_resources_empty')}</p>`;
  }
}
function openLibraryCategory(key){libraryView={level:'courses',category:key};renderLibraryView();}
function openLibraryCourse(course){libraryView.level='course';libraryView.course=course;renderLibraryView();}
function backToLibraryCategories(){libraryView={level:'categories',category:null};renderLibraryView();}
function switchFT(t,el2){ftab=t;document.querySelectorAll('.stab').forEach(b=>b.classList.remove('on'));el2.classList.add('on');renderFind();}
function toggleFav(uid){
  const wasFav=favs.has(uid);
  if(wasFav){favs.delete(uid);}else{favs.add(uid);}
  saveFavs();
  if(!wasFav){
    const u=allUsers.find(x=>x.uid===uid);
    if(u){
      db.collection('notifications').add({toUid:uid,icon:'⭐',title:'New Favourite!',body:(MP?.name||'Someone')+' added you to favourites!',read:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    }
    showToast('⭐ Favourited!');
  }else showToast('💔 Removed');
  renderFind(el('findQ')?.value||'');
}
function mscore(u){if(!MP)return 0;let s=0;if(u.country&&u.country===MP.country)s+=35;if(u.uni&&u.uni===MP.uni)s+=35;if(u.course&&u.course===MP.course)s+=30;return s;}
function renderFind(q=""){
  const f=el('findL');
  if(!allUsers.length){
    f.innerHTML=`<p style='text-align:center;color:#888;'>${t('find_loading')}</p>`;
    db.collection('users').get().then(sn=>{allUsers=sn.docs.map(d=>({...d.data(),uid:d.id}));renderFind(q);});
    return;
  }
  let list=ftab==='fav'?allUsers.filter(u=>favs.has(u.uid)):[...allUsers];
  if(q)list=list.filter(u=>{
    const s=q.toLowerCase();
    return(u.name||'').toLowerCase().includes(s)||(u.major||'').toLowerCase().includes(s)||(u.country||'').toLowerCase().includes(s)||(u.uni||'').toLowerCase().includes(s)||(u.course||'').toLowerCase().includes(s);
  });
  if(ftab==='match')list=list.filter(u=>u.uid!==CU?.uid).sort((a,b)=>mscore(b)-mscore(a));
  if(!list.length){f.innerHTML=`<p style='text-align:center;color:#888;'>${t('find_no_results')}</p>`;return;}
  f.innerHTML='';
  list.forEach(u=>{
    const isSelf=u.uid===CU?.uid,isFav=favs.has(u.uid),sc=mscore(u);
    const st=getStatusInfo(u.status,u.lastSeen);
    const langs=(u.langs||[]).map(l=>`<span class="lang-chip">${l}</span>`).join('');
    const skills=(u.skills||[]).map(s=>`<span class="tbadge" style="background:#fff3e0;color:#e65100;">${s}</span>`).join('');
    const av=u.photo?`<img src="${u.photo}">`:'👤';
    f.innerHTML+=`<div class="card">
      ${!isSelf?`<button class="fav-btn" onclick="toggleFav('${u.uid}')">${isFav?'⭐':'☆'}</button>`:''}
      <div style="display:flex;gap:10px;margin-bottom:6px;">
        <div class="av-wrap" style="width:54px;height:54px;cursor:pointer;" onclick="openProfile('${u.uid}')"><div class="avatar ${statusRingOutlineClass(u.uid)}" style="width:54px;height:54px;">${av}</div><div class="odot ${st.cls}"></div></div>
        <div style="flex:1;overflow:hidden;">
          <b style="color:var(--btnB);font-size:14px;cursor:pointer;" onclick="openProfile('${u.uid}')">${esc(u.name||'?')}${isSelf?` <span style="font-size:10px;background:#27ae60;color:#fff;padding:1px 5px;border-radius:6px;">${t('find_you_badge')}</span>`:''}</b>
          ${u.bio?`<p style="font-size:11px;font-style:italic;color:var(--sub);margin:1px 0;">${esc(u.bio)}</p>`:''}
          <p style="font-size:11px;color:var(--sub);margin:1px 0;">${getFlag(u.country||'')} ${u.country||'—'} | ${ic('landmark')} ${u.uni||'—'}</p>
          <p style="font-size:11px;color:var(--sub);margin:1px 0;">${ic('book')} ${u.course||'—'} ${u.year?'('+u.year+')':''}</p>
          ${getIntentBadge(u.intent||'')}
        </div>
      </div>
      ${langs?`<div style="margin:3px 0;">${langs}</div>`:''}
      ${skills?`<div style="margin:3px 0;">${skills}</div>`:''}
      ${ftab==='match'&&!isSelf?`<div style="background:linear-gradient(135deg,var(--btnB),#1565c0);color:#fff;border-radius:10px;padding:9px;margin:6px 0;"><b style="font-size:24px;">${sc}%</b> ${t('find_match_label')}<div style="height:5px;background:rgba(255,255,255,.3);border-radius:3px;margin:4px 0;"><div style="height:100%;width:${sc}%;background:#fff;border-radius:3px;"></div></div></div>`:''}
      ${!isSelf?inviteBtnHtml(u.uid,u.name):`<p style="font-size:11px;color:var(--sub);text-align:center;margin-top:6px;">${t('find_own_profile')}</p>`}
    </div>`;
  });
}

// ── CHAT ──
function getCID(a,b){return [a,b].sort().join('_');}
function messageMillis(value){
  if(value?.toMillis)return value.toMillis();
  if(value?.seconds)return value.seconds*1000;
  return Number(value)||0;
}
function displayMessageTime(value){
  if(typeof value==='string')return value;
  const ms=messageMillis(value);
  if(!ms)return '';
  const d=new Date(ms);
  return d.getHours().toString().padStart(2,'0')+':'+d.getMinutes().toString().padStart(2,'0');
}
let curChatDeliveredAt={};
const TICK_ONE='<svg class="tk" viewBox="0 0 18 11" width="16" height="10" aria-hidden="true"><path d="M1.5 6 5 9.4 13.3 1.8"/></svg>';
const TICK_TWO='<svg class="tk" viewBox="0 0 18 11" width="18" height="10" aria-hidden="true"><path d="M1 6 4.4 9.4 11.7 1.8"/><path d="M5.8 6 9.2 9.4 16.5 1.8"/></svg>';
// sent = one grey tick, delivered = two grey ticks, read = two blue ticks.
// Only the sender ever sees them, on their own messages.
function tickMarkup(state,ctx){
  return `<span class="tkw ${state}${ctx?' '+ctx:''}">${state==='sent'?TICK_ONE:TICK_TWO}</span>`;
}
function receiptStateFrom(ms,seenFlag,otherReadAt,otherDeliveredAt){
  if(seenFlag||(ms>0&&messageMillis(otherReadAt)>=ms))return 'read';
  if(ms>0&&messageMillis(otherDeliveredAt)>=ms)return 'delivered';
  return 'sent';
}
function receiptState(m,isGrp){
  if(m.status==='sending')return 'sent';
  const seen=!!(m.seen||m.openedAt||m.voicePlayed);
  if(isGrp)return seen?'read':'sent';
  const other=curChat?.uid;
  return receiptStateFrom(messageMillis(m.time),seen,other?curChatReadAt[other]:0,other?curChatDeliveredAt[other]:0);
}
function inboxTickState(d,other){
  const last=Number(d.lastMessageAt||0);
  return receiptStateFrom(last,false,(d.readUpTo||{})[other],(d.deliveredAt||{})[other]);
}
// The receiver's device confirms arrival as soon as the conversation summary reaches it,
// even if the chat is not open. deliveredAt reuses the sender's own message timestamp,
// so the comparison does not depend on both phones having the same clock.
const _deliveredWritten={};
function markDeliveredFromSnapshot(docs,me){
  docs.forEach(d=>{
    const c=d.data()||{};
    if(!c.lastSenderUid||c.lastSenderUid===me)return;
    const last=Number(c.lastMessageAt||0);
    const done=Math.max(Number((c.deliveredAt||{})[me]||0),Number(_deliveredWritten[d.id]||0));
    if(!last||last<=done)return;
    _deliveredWritten[d.id]=last;
    d.ref.set({deliveredAt:{[me]:last}},{merge:true}).catch(()=>{_deliveredWritten[d.id]=0;});
  });
}
function messageWasReadByOther(m){
  if(!m||m.senderUid!==CU?.uid||!curChat?.uid)return false;
  return messageMillis(curChatReadAt[curChat.uid])>=messageMillis(m.time);
}
function refreshPrivateReceipts(){
  if(!curChat)return;
  document.querySelectorAll('#msgB .bw.s').forEach(bw=>{
    const holders=bw.querySelectorAll('[data-tick]');
    if(!holders.length)return;
    const sending=bw.dataset.status==='sending';
    const state=sending?'sent':receiptStateFrom(Number(bw.dataset.time)||0,bw.dataset.seen==='1',curChatReadAt[curChat.uid],curChatDeliveredAt[curChat.uid]);
    holders.forEach(h=>{
      const label=h.dataset.tick==='label'&&state==='read'?` <span class="seenlbl">${t('msg_seen')}</span>`:'';
      h.innerHTML=tickMarkup(state)+label;
    });
  });
}
// Firestore's set(...,{merge:true}) does NOT parse dotted keys as nested paths: a key like
// 'unread.<cid>' creates a literal top-level field named "unread.<cid>" and never touches the
// `unread` map the app actually reads — so "mark as read" writes silently landed in the wrong
// place and the old counter came back after every refresh. Always send nested objects.
function readState(key,unread,readAt){
  return {unread:{[key]:unread},readAt:{[key]:readAt}};
}
let _lastChatReadWrite={};
async function firestoreRetry(work,label){
  let lastError=null;
  for(let attempt=0;attempt<2;attempt++){
    try{return await work();}
    catch(error){
      lastError=error;
      if(attempt===0)await new Promise(resolve=>setTimeout(resolve,350));
    }
  }
  console.warn(label+' failed:',lastError?.code||lastError?.message||lastError);
  throw lastError;
}
async function recordPrivateSend(cid,receiverUid,lastMsg,extra={}){
  if(!cid||!receiverUid||!CU?.uid)return;
  const sentAt=Date.now();
  const chatUpd={participants:[CU.uid,receiverUid],lastFor:firebase.firestore.FieldValue.delete(),lastMsg,lastTime:now(),lastTs:firebase.firestore.FieldValue.serverTimestamp(),lastMessageAt:sentAt,lastSenderUid:CU.uid,unread:{[receiverUid]:firebase.firestore.FieldValue.increment(1),[CU.uid]:0},...extra};
  // Delivery depends only on the shared chat summary. Never put a write to
  // the receiver's private user document on this critical path: security
  // rules may reject it and must not prevent the conversation update.
  await firestoreRetry(()=>db.collection('chats').doc(cid).set(chatUpd,{merge:true}),'chat summary');
  // The sender owns this document, so this read-state repair is safe but
  // secondary to the shared chat write.
  firestoreRetry(()=>db.collection('users').doc(CU.uid).set({chatIds:firebase.firestore.FieldValue.arrayUnion(cid),...readState(cid,0,sentAt)},{merge:true}),'sender read state').catch(()=>{});
}
async function writePrivateMessageAndSummary(cid,receiverUid,msgRef,msg,lastMsg,extra={}){
  if(!cid||!receiverUid||!CU?.uid)return;
  const sentAt=Number(msg.time)||Date.now();
  const chatUpd={participants:[CU.uid,receiverUid],lastFor:firebase.firestore.FieldValue.delete(),lastMsg,lastTime:now(),lastTs:firebase.firestore.FieldValue.serverTimestamp(),lastMessageAt:sentAt,lastSenderUid:CU.uid,unread:{[receiverUid]:firebase.firestore.FieldValue.increment(1),[CU.uid]:0},...extra};
  // The message and the shared chat summary must succeed together. If only the
  // message is written, the receiver's inbox listener has no reliable signal
  // that a new conversation item exists.
  await firestoreRetry(()=>{
    const batch=db.batch();
    batch.set(msgRef,msg);
    batch.set(db.collection('chats').doc(cid),chatUpd,{merge:true});
    return batch.commit();
  },'private message delivery');
  firestoreRetry(()=>db.collection('users').doc(CU.uid).set({chatIds:firebase.firestore.FieldValue.arrayUnion(cid),...readState(cid,0,sentAt)},{merge:true}),'sender read state').catch(()=>{});
}
function chatIsReallyViewed(){
  if(document.visibilityState!=='visible')return false;
  // On a computer, a visible window that is not focused (another window in front) is not "reading".
  // Phones always have one foreground page, and some WebViews report hasFocus() wrongly, so skip it there.
  const touch=('ontouchstart' in window)||(navigator.maxTouchPoints>0);
  if(touch)return true;
  return typeof document.hasFocus==='function'?document.hasFocus():true;
}
async function markChatRead(cid,force=false){
  if(!cid||!CU?.uid)return;
  // A conversation only counts as read while the page is visible AND focused: a chat left open
  // in a background tab or window must not mark new messages as read.
  if(!chatIsReallyViewed())return;
  if(!window._unreadOverride)window._unreadOverride={};
  window._unreadOverride[cid]=0;
  if(window._inboxUnreadMap)window._inboxUnreadMap[cid]=0;
  const nowMs=Date.now();
  // Opening a chat clears the UI immediately, but do not send the same pair of
  // read-state writes every few seconds while the conversation remains open.
  // Repeated writes were competing with message delivery on unstable mobile links.
  if(!force&&nowMs-Number(_lastChatReadWrite[cid]||0)<10000)return;
  _lastChatReadWrite[cid]=nowMs;
  const userUnread=readState(cid,0,nowMs);
  // The shared chat counter drives the badge, so it must be cleared even if the
  // user document write fails. Both writes are independent.
  let incomingMs=0;
  try{
    if(curChat&&getCID(CU.uid,curChat.uid)===cid){
      document.querySelectorAll('#msgB .bw.o').forEach(b=>{incomingMs=Math.max(incomingMs,Number(b.dataset.time)||0);});
    }
    const cd=_cachedInboxDocs?.find(d=>d.id===cid)?.data();
    if(cd&&cd.lastSenderUid&&cd.lastSenderUid!==CU.uid)incomingMs=Math.max(incomingMs,Number(cd.lastMessageAt||0));
  }catch(e){}
  const chatRead={...readState(CU.uid,0,nowMs),...(incomingMs>0?{readUpTo:{[CU.uid]:incomingMs}}:{})};
  const results=await Promise.allSettled([
    db.collection('chats').doc(cid).set(chatRead,{merge:true}),
    db.collection('users').doc(CU.uid).set(userUnread,{merge:true})
  ]);
  if(results[0].status==='rejected')_lastChatReadWrite[cid]=0; // retry on the next heartbeat
  if(results.every(r=>r.status==='rejected'))throw results[0].reason;
  if(window._inboxUnreadMap)window._inboxUnreadMap[cid]=0;
  if(_cachedInboxDocs)renderInbox(el('inboxQ')?.value||'',{docs:_cachedInboxDocs});
}
window.addEventListener('focus',()=>{
  if(curChat&&CU){
    try{void markChatRead(getCID(CU.uid,curChat.uid),true).catch(()=>{});}catch(e){}
    try{window._privateMsgRefresh?.();}catch(e){}
  }
});
function setupMsgBL(){
  // Replaced by setupInbox() which handles both badge and real-time inbox updates
  setupInbox();
}
function openChat(name,uid){
  if(!CU?.uid)return;
  if(!uid||uid==='undefined'||uid==='null'||uid===''){
    const found=allUsers.find(u=>u.name===name||u.name?.toLowerCase()===name?.toLowerCase());
    if(found)uid=found.uid;else return showToast('❌ User not found. Try from Find tab.');
  }
  if(uid===CU?.uid)return showToast('❌ Cannot message yourself');
  // Unsubscribe all old listeners
  if(chatUnsub){chatUnsub();chatUnsub=null;}
  if(window._typingUnsub){window._typingUnsub();window._typingUnsub=null;}
  if(window._statusUnsub){window._statusUnsub();window._statusUnsub=null;}
  if(grpPresenceUnsub){grpPresenceUnsub();grpPresenceUnsub=null;}
  curChat=null;replyMsg=null;
  const mb=el('msgB');if(mb)mb.innerHTML='';
  curChat={name,uid};
  pushModalState();
  el('chatT').textContent=name;
  try{if(!(el('mIn')?.value||'').trim())setMicIcon('sendIcon');}catch(e){}
  const other=allUsers.find(u=>u.uid===uid);
  const st=getStatusInfo(other?.status,other?.lastSeen);
  const chatStEl=el('chatSt');
  if(chatStEl){chatStEl.className=`chat-status-dot ${st.cls}`;chatStEl.title=st.label;chatStEl.textContent='';}
  window._chatTypingText='';window._chatOther={status:other?.status,lastSeen:other?.lastSeen};updateChatSub();
  const chatAvEl=el('chatAv');
  if(chatAvEl)chatAvEl.innerHTML=other?.photo?`<img src="${other.photo}" style="width:100%;height:100%;object-fit:cover;">`:esc((name||'?')[0]||'?').toUpperCase();
  const chatHdrInfoEl=el('chatHdrInfo');
  if(chatHdrInfoEl)chatHdrInfoEl.onclick=()=>openProfile(uid);
  el('chatW').style.display='flex';
  el('rplybar').style.display='none';
  el('csBar').style.display='none';
  closeMediaPanel();closeStickers();
  // Setup swipe-up to record on mic button
  setTimeout(()=>setupVoiceSwipe('sendB',startVoice,stopAndSendVoice,cancelVoice),100);

  const cid=getCID(CU.uid,uid);

  // Zero unread immediately in ALL in-memory sources so badge vanishes instantly
  if(window._inboxUnreadMap)window._inboxUnreadMap[cid]=0;
  // Override map hard-forces 0 even if Firestore snapshot still has old value
  if(!window._unreadOverride)window._unreadOverride={};
  window._unreadOverride[cid]=0;
  updateMsgNavBadge();
  void markChatRead(cid,true).catch(e=>console.warn('initial chat read:',e?.code||e?.message||e));
  if(chatReadHeartbeat)clearInterval(chatReadHeartbeat);
  chatReadHeartbeat=setInterval(()=>{
    if(curChat?.uid===uid&&document.visibilityState!=='hidden')void markChatRead(cid).catch(()=>{});
  },10000);
  // Re-render inbox immediately — badge gone before any Firestore round-trip
  if(_cachedInboxDocs)renderInbox(el('inboxQ')?.value||'',{docs:_cachedInboxDocs});

  // Live status listener
  window._statusUnsub=db.collection('users').doc(uid).onSnapshot(snap=>{
    if(!snap.exists)return;
    const s=getStatusInfo(snap.data()?.status,snap.data()?.lastSeen);
    const chatStEl=el('chatSt');
    if(chatStEl){chatStEl.className=`chat-status-dot ${s.cls}`;chatStEl.title=s.label;chatStEl.textContent='';}
    window._chatOther={status:snap.data()?.status,lastSeen:snap.data()?.lastSeen};updateChatSub();
  });

  // Init chat doc + clear unread in Firestore
  const initData={participants:[CU.uid,uid]};
  db.collection('chats').doc(cid).set(initData,{merge:true}).then(()=>{
    db.collection('users').doc(CU.uid).update({chatIds:firebase.firestore.FieldValue.arrayUnion(cid)}).catch(()=>{});
    db.collection('users').doc(uid).update({chatIds:firebase.firestore.FieldValue.arrayUnion(cid)}).catch(()=>{});
    markChatRead(cid).then(()=>{
      // Keep the local override until the user snapshot confirms zero. This
      // prevents a stale snapshot from restoring the blue badge while opening.
    }).catch(e=>console.warn('mark chat read:',e?.code||e?.message||e));
  }).catch(e=>console.log('chatInit:',e));

  // Messages listener. Do not order by createdAt: older documents can lack
  // that field, which makes orderBy hide messages or fail on mobile. Sort the
  // snapshot locally so legacy and new messages are displayed together.
  let _msgLimit=100;
  const _loadMsgs=(lim)=>{
    if(chatUnsub){chatUnsub();chatUnsub=null;}
    const messageRef=db.collection('chats').doc(cid).collection('messages');
    let timestampDocs=[],legacyDocs=[];
    // Keep known message documents across overlapping realtime snapshots. Each
    // query can emit a partial cached view before the other catches up.
    const messageDocsById=new Map();
    const rememberMessageSnapshot=sn=>{
      sn.docs.forEach(d=>messageDocsById.set(d.id,d));
      try{
        sn.docChanges().forEach(change=>{
          if(change.type!=='removed')return;
          // A removed change also happens when a message simply leaves the limited
          // window, so confirm on the server that it was really deleted.
          const id=change.doc.id;
          change.doc.ref.get({source:'server'}).then(snap=>{
            if(!snap.exists)window._privateMsgForget?.(id);
          }).catch(()=>{});
        });
      }catch(e){}
    };
    const messageSortTime=m=>{
      const timestamp=messageMillis(m.createdAt)||messageMillis(m.time);
      if(timestamp)return timestamp;
      const match=String(m.time||'').match(/^([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?$/);
      return match?(Number(match[1])*3600000+Number(match[2])*60000+Number(match[3]||0)*1000):0;
    };
    const renderMessages=()=>{
      const byId=new Map(messageDocsById);
      [...legacyDocs,...timestampDocs].forEach(d=>byId.set(d.id,d));
      const pending=pendingPrivateMessages[cid]||(pendingPrivateMessages[cid]=new Map());
      pending.forEach((message,id)=>{
        if(byId.has(id))pending.delete(id);
        else byId.set(id,{id,data:()=>message,_pending:true});
      });
      const docs=[...byId.values()].map(d=>({id:d.id,...d.data(),_doc:d})).sort((a,b)=>{
        const delta=messageSortTime(a)-messageSortTime(b);
        return delta||a.id.localeCompare(b.id);
      });
      const mb=el('msgB');
      mb.innerHTML='';
      docs.forEach(m=>{
        if(m.senderUid!==CU.uid&&(m.status==='sending'||m.status==='failed'))return;
        const bbl=buildBbl(m,false);if(!bbl)return;
        const tmp=document.createElement('div');tmp.innerHTML=bbl;
        const node=tmp.firstElementChild;if(node)mb.appendChild(node);
      });
      const visibleSnapshotDocs=new Map();
      [...legacyDocs,...timestampDocs].forEach(d=>visibleSnapshotDocs.set(d.id,d));
      const unseen=[...visibleSnapshotDocs.values()].map(d=>({id:d.id,...d.data(),_doc:d}))
        .filter(m=>chatIsReallyViewed()&&m.senderUid!==CU.uid&&!m.seen);
      if(unseen.length){
        const seenBatch=db.batch();
        unseen.forEach(m=>seenBatch.update(m._doc.ref,{seen:true}));
        seenBatch.commit().catch(()=>{});
      }
      mb.scrollTop=mb.scrollHeight;
      if(curChat?.uid===uid)void markChatRead(cid,unseen.length>0).catch(()=>{});
    };
    // Direct server read of the newest messages. Used when the shared chat
    // document reports a new message that the realtime listeners have not
    // delivered to the page yet, and when a listener fails.
    const forceRefresh=async()=>{
      if(curChat?.uid!==uid)return;
      try{
        const [ra,rb]=await Promise.all([
          messageRef.orderBy('createdAt','desc').limit(lim).get({source:'server'}).catch(()=>null),
          messageRef.orderBy('time','desc').limit(lim).get({source:'server'}).catch(()=>null)
        ]);
        if(curChat?.uid!==uid)return;
        if(ra){timestampDocs=ra.docs;rememberMessageSnapshot(ra);}
        if(rb){legacyDocs=rb.docs;rememberMessageSnapshot(rb);}
        if(ra||rb)renderMessages();
      }catch(e){}
    };
    window._privateMsgRefresh=forceRefresh;
    window._privateMsgForget=id=>{
      messageDocsById.delete(id);
      timestampDocs=timestampDocs.filter(d=>d.id!==id);
      legacyDocs=legacyDocs.filter(d=>d.id!==id);
      renderMessages();
    };
    const handleError=e=>{
      console.warn('Private messages listener; retrying:',e?.code||e?.message||e);
      void forceRefresh();
      if(chatUnsub){chatUnsub();chatUnsub=null;}
      setTimeout(()=>{if(curChat?.uid===uid)_loadMsgs(lim);},1200);
    };
    const unsubscribers=[];
    unsubscribers.push(messageRef.orderBy('createdAt','desc').limit(lim).onSnapshot(sn=>{
      timestampDocs=sn.docs;
      rememberMessageSnapshot(sn);
      renderMessages();
    },handleError));
    // Older StudyLink messages may have only a display-time field. This
    // second bounded query keeps those messages visible while the timestamp
    // query reliably selects the newest messages first.
    unsubscribers.push(messageRef.orderBy('time','desc').limit(lim).onSnapshot(sn=>{
      legacyDocs=sn.docs;
      rememberMessageSnapshot(sn);
      renderMessages();
    },handleError));
    chatUnsub=()=>unsubscribers.forEach(unsubscribe=>unsubscribe());
  };
  window._loadMoreMsgs=()=>{_msgLimit+=100;_loadMsgs(_msgLimit);};
  _loadMsgs(_msgLimit);
  // Listen to the shared chat and each participant's mirror. The mirror is
  // sender-owned, so either account can publish and the other can receive it.
  let latestChat={},latestMirror={};
  const paint=()=>{
    const merged={presence:{...(latestChat.presence||{})}};
    const remoteUid=uid;
    const mirror=latestMirror.presenceChats?.[cid]||{};
    if(mirror.typing===true||mirror.recording===true){
      merged.presence[remoteUid]={...merged.presence[remoteUid],...mirror};
    }
    renderPrivatePresence(merged);
  };
  let lastChatSig=null;
  const chatPresenceUnsub=db.collection('chats').doc(cid).onSnapshot(sn=>{
    latestChat=sn.data()||{};
    const chatSig=String(latestChat.lastMessageId||'')+'|'+String(latestChat.lastMessageAt||'')+'|'+String(messageMillis(latestChat.lastTs)||'');
    if(chatSig!==lastChatSig){
      lastChatSig=chatSig;
      if(latestChat.lastSenderUid&&latestChat.lastSenderUid!==CU.uid)void window._privateMsgRefresh?.();
    }
    curChatReadAt[uid]=latestChat.readUpTo?.[uid]||0;
    curChatDeliveredAt[uid]=latestChat.deliveredAt?.[uid]||0;
    paint();
    refreshPrivateReceipts();
  });
  const mirrorPresenceUnsub=db.collection('users').doc(uid).onSnapshot(sn=>{latestMirror=sn.data()||{};paint();});
  window._typingUnsub=()=>{chatPresenceUnsub();mirrorPresenceUnsub();};
}
function closeChat(){
  if(curChat&&CU){clearTimeout(typDebounce);void clearPresenceState('private',getCID(CU.uid,curChat.uid));}
  if(chatReadHeartbeat){clearInterval(chatReadHeartbeat);chatReadHeartbeat=null;}
  el('typebar').style.display='none';
  el('chatW').style.display='none';
  if(chatUnsub){chatUnsub();chatUnsub=null;}
  if(window._typingUnsub){window._typingUnsub();window._typingUnsub=null;}
  if(window._statusUnsub){window._statusUnsub();window._statusUnsub=null;}
  if(isRec)cancelVoice();
  curChat=null;replyMsg=null;
  el('rplybar').style.display='none';
  closeMediaPanel();closeStickers();clearSelection();
  consumeModalState();
}
function onMsgInput(){
  if(!curChat)return;
  const hasText=el('mIn').value.trim().length>0;
  const icon=el('sendIcon');
  if(hasText){setSendIcon('sendIcon');el('sendB').style.background='var(--btnB)';}
  else if(isRec){/* keep the voice-send arrow while recording */}
  else setMicIcon('sendIcon');
  const cid=getCID(CU.uid,curChat.uid);
  clearTimeout(typDebounce);
  if(hasText){
    void setPresenceState('private',cid,'typing',true);
    typDebounce=setTimeout(()=>void setPresenceState('private',cid,'typing',false),2000);
  }else void setPresenceState('private',cid,'typing',false);
}
function onGMsgInput(){
  if(!curGrp)return;
  const hasText=el('gIn').value.trim().length>0;
  const icon=el('gSendIcon');
  if(hasText)setSendIcon('gSendIcon');
  else if(gIsRec){/* keep the voice-send arrow while recording */}
  else setMicIcon('gSendIcon');
  const gid=curGrp.id;clearTimeout(gTypDebounce);
  if(hasText){
    void setPresenceState('group',gid,'typing',true);
    gTypDebounce=setTimeout(()=>void setPresenceState('group',gid,'typing',false),2000);
  }else void setPresenceState('group',gid,'typing',false);
}
function smartSend(){
  if(isRec){stopAndSendVoice();return;}
  if(vFinalizing){showToast('⏳ Finalisation du vocal en cours…');return;}
  const hasText=el('mIn').value.trim().length>0;
  if(hasText){sendMsg();return;}
  startVoice(false);
}
function smartGSend(){
  if(gIsRec){stopAndSendGVoice();return;}
  if(gVFinalizing){showToast('⏳ Finalisation du vocal en cours…');return;}
  const hasText=el('gIn').value.trim().length>0;
  if(hasText){sendGMsg();return;}
  startGVoice(false);
}
// Camera: open real device camera
function openCamera(dest){
  fType='image';
  const fi=el(dest==='g'?'fGCam':'fCam');
  fi.value='';fi.click();
}
function toggleCS(){const b=el('csBar');b.style.display=b.style.display==='none'?'block':'none';if(b.style.display==='block')el('csQ').focus();}
function searchMsgs(q){el('msgB').querySelectorAll('.bw').forEach(b=>{b.style.display=!q||b.textContent.toLowerCase().includes(q.toLowerCase())?'':'none';});}
function startReply(id){
  const bw=document.querySelector(`.bw[data-id="${id}"]`);if(!bw)return;
  replyMsg={id,text:bw.querySelector('.bbl')?.textContent?.slice(0,60)||'',sender:bw.dataset.sender||''};
  el('rplyT').textContent='↩ '+replyMsg.sender+': '+replyMsg.text;
  el('rplybar').style.display='block';el('mIn').focus();
}
function cancelRply(){replyMsg=null;el('rplybar').style.display='none';}

// MEDIA & STICKER PANELS
function toggleMediaPanel(){const p=el('mediaPanel');p.style.display=p.style.display==='block'?'none':'block';closeStickers();}
function closeMediaPanel(){el('mediaPanel').style.display='none';}
function toggleGMediaPanel(){const p=el('gMediaPanel');p.style.display=p.style.display==='block'?'none':'block';}
function closeGMediaPanel(){el('gMediaPanel').style.display='none';}
let stickerOpen=false;
function toggleKbSticker(){
  const p=el('stickerPanel');
  stickerOpen=!stickerOpen;
  p.style.display=stickerOpen?'block':'none';
  // Swap icon: keyboard when panel open (tap to close), face when closed (tap to open)
  const icon=el('kbIcon');
  if(icon){
    if(stickerOpen){
      icon.innerHTML='<path d="M20 5H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-1 5H5v-2h2v2zm10 0H9v-2h8v2zm0-3h-2v-2h2v2zm0-3h-2V8h2v2zm-4 0h-2V8h2v2zm0 3h-2v-2h2v2z"/>';
    }else{
      icon.innerHTML='<path d="M34 4H14C8.477 4 4 8.477 4 14v20c0 5.523 4.477 10 10 10h20c5.523 0 10-4.477 10-10V14C44 8.477 39.523 4 34 4zm0 4c3.309 0 6 2.691 6 6v20c0 3.309-2.691 6-6 6H14c-3.309 0-6-2.691-6-6V14c0-3.309 2.691-6 6-6h20zM17 19a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm14 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm-7 8c-3.5 0-6.5 2-8 5h16c-1.5-3-4.5-5-8-5z"/>';
    }
  }
  closeMediaPanel();
  if(stickerOpen)switchStickerTab('emoji');
}
function toggleStickers(){toggleKbSticker();}
function closeStickers(){stickerOpen=false;el('stickerPanel').style.display='none';}
let _stickerTab='emoji';
function switchStickerTab(tab){
  _stickerTab=tab;
  ['emoji','stickers','flags','gif'].forEach(t=>{
    const btn=el('stab_'+t);
    if(btn){
      btn.style.background=t===tab?'var(--btnB)':'var(--card)';
      btn.style.color=t===tab?'#fff':'var(--sub)';
    }
  });
  const grid=el('stickerGrid');grid.innerHTML='';
  if(tab==='stickers'){
    grid.innerHTML=`<div style="text-align:center;padding:20px 12px;color:var(--sub);font-size:13px;">
      <svg viewBox="0 0 24 24" style="width:40px;height:40px;fill:var(--sub);margin-bottom:8px;"><path d="M2 4.5A2.5 2.5 0 0 1 4.5 2h15A2.5 2.5 0 0 1 22 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15zm2.5-.5a.5.5 0 0 0-.5.5v15a.5.5 0 0 0 .5.5h15a.5.5 0 0 0 .5-.5v-15a.5.5 0 0 0-.5-.5h-15zM9 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm6 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm-7.5 5h9a4.5 4.5 0 0 1-9 0z"/></svg>
      <b style="display:block;margin-bottom:4px;">Stickers</b>
      <p style="font-size:11px;opacity:.8;">Stickers sent to you will be saved here automatically.</p>
    </div>`;
    return;
  }
  if(tab==='gif'){
    grid.innerHTML='<div style="padding:12px;text-align:center;color:var(--sub);font-size:13px;">GIF search coming soon!</div>';
    return;
  }
  const items=tab==='flags'?FLAGS:STICKERS;
  items.forEach(s=>{
    const b=document.createElement('button');b.className='sticker-btn';b.textContent=s;
    b.onclick=()=>insertEmoji(s);grid.appendChild(b);
  });
}
function insertEmoji(emoji){
  const inp=curGrp?el("gIn"):el("mIn");
  if(!inp)return;
  const pos=inp.selectionStart||inp.value.length;
  inp.value=inp.value.slice(0,pos)+emoji+inp.value.slice(pos);
  inp.setSelectionRange(pos+emoji.length,pos+emoji.length);
  inp.focus();
  curGrp?onGMsgInput():onMsgInput();
}
async function groupWriteAllowed(){
  if(!curGrp||!CU)return false;
  try{
    const gs=await db.collection('groups').doc(curGrp.id).get();
    if((gs.data()?.blockedUsers||[]).includes(CU.uid)){showToast(t('group_blocked_write'));return false;}
  }catch(e){return false;}
  return true;
}
async function sendSticker(sticker){
  if(!curChat&&!curGrp)return;
  if(curGrp&&!(await groupWriteAllowed()))return;
  const cid=curChat?getCID(CU.uid,curChat.uid):null;
  const msg={type:'text',text:sticker,senderUid:CU.uid,senderName:MP?.name||'',time:messageTime(),seen:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()};
  if(cid){
    db.collection('chats').doc(cid).collection('messages').add(msg);
    void recordPrivateSend(cid,curChat.uid,sticker);
  }else if(curGrp){
    db.collection('groups').doc(curGrp.id).collection('messages').add({...msg,senderPhoto:myPho||''});
  }
  closeStickers();
}

function sendSpecial(type){
  if(!curChat)return;
  let text='';
  if(type==='poll')text=prompt(t('prompt_poll_question'));
  else if(type==='event')text=prompt(t('prompt_event_details'));
  else if(type==='location')text=prompt(t('prompt_location'));
  else if(type==='link')text=prompt(t('prompt_enter_url'));
  if(!text)return;
  const icons={poll:'📊',event:'📅',location:'📍',link:'🔗'};
  const cid=getCID(CU.uid,curChat.uid);
  db.collection('chats').doc(cid).collection('messages').add({
    type:'text',text:`${icons[type]} ${text}`,senderUid:CU.uid,senderName:MP?.name||'',
    time:messageTime(),seen:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()
  });
  void recordPrivateSend(cid,curChat.uid,icons[type]+' '+text);
}

async function sendMsg(){
  const inp=el('mIn');if(!inp.value.trim()||!curChat)return;
  const text=inp.value.trim();inp.value='';
  setMicIcon('sendIcon');
  const cid=getCID(CU.uid,curChat.uid);const t=messageTime();
  clearTimeout(typDebounce);void setPresenceState('private',cid,'typing',false);
  const md={type:'text',text,senderUid:CU.uid,senderName:MP?.name||'',time:t,seen:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()};
  if(replyMsg)md.replyTo={text:replyMsg.text,senderName:replyMsg.sender};
  replyMsg=null;el('rplybar').style.display='none';
  const msgRef=db.collection('chats').doc(cid).collection('messages').doc();
  const localMsg={...md,id:msgRef.id};
  if(!pendingPrivateMessages[cid])pendingPrivateMessages[cid]=new Map();
  pendingPrivateMessages[cid].set(msgRef.id,localMsg);
  insertPendingBubble(localMsg,false);
  try{
    // Paint the outgoing bubble before any network round-trip, then commit the
    // message and the conversation summary together for reliable delivery.
    await writePrivateMessageAndSummary(cid,curChat.uid,msgRef,md,text,{lastMessageId:msgRef.id});
  }catch(e){
    pendingPrivateMessages[cid]?.delete(msgRef.id);
    document.querySelector(`.bw[data-id="${msgRef.id}"]`)?.remove();
    showToast('❌ '+e.message);
    return;
  }
  // Message notification goes to Msgs tab only — NOT to alerts
  // unread count handled by setupMsgBL
}

// ── GROUP ──
async function openGroup(postId,name){
  if(!postId||postId==='undefined'){showToast(t('group_not_found'));return;}
  showOv(true);
  const gref=db.collection('groups').doc(postId);
  const localPost=cachedPosts.find(p=>p.id===postId&&p.type==='Group');
  let groupData=null;
  try{
    const gs=await gref.get();
    if(gs.exists)groupData=gs.data()||{};
  }catch(e){
    // Firestore can reject a server read while the device is temporarily offline.
    // The group post already contains enough information to open the conversation shell.
    console.warn('Group metadata unavailable; using cached post:',e?.message||e);
    groupData=localPost?{name:localPost.groupName||name,creatorUid:localPost.uid,members:localPost.members||[]} : null;
  }
  if(!groupData){showToast(t('group_unavailable'));showOv(false);return;}
  try{
    curGrp={id:postId,name:name||groupData.name||localPost?.groupName||t('group_name_default'),ownerUid:groupData.ownerUid||groupData.creatorUid||'',photo:groupData.photo||localPost?.groupPhoto||''};
    const groupInviteAllowed=canInviteToGroup(groupData,CU?.uid);
    if(el('gcmInviteBtn'))el('gcmInviteBtn').style.display=groupInviteAllowed?'block':'none';
    pushModalState();
    try{markGroupRead(postId);}catch(e){}
    el('grpT').textContent=curGrp.name;try{if(!(el('gIn')?.value||'').trim())setMicIcon('gSendIcon');}catch(e){}el('groupW').style.display='flex';
    el('grpAv').innerHTML=curGrp.photo?`<img src="${curGrp.photo}" style="width:100%;height:100%;object-fit:cover;">`:ic('house','1em');
    const owner=allUsers.find(u=>u.uid===curGrp.ownerUid);
    el('grpOwnerLine').innerHTML=owner?`${ic('crown','1em')} ${esc(owner.name||'')}`:'';
    // Fresh chat shell each time — a group opened before could otherwise leave its
    // messages and welcome card behind when a different group is opened next.
    const createdDate=groupData.createdAt?.toDate?groupData.createdAt.toDate():null;
    const createdStr=createdDate?createdDate.toLocaleDateString(appLang==='fr'?'fr-FR':'en-US',{year:'numeric',month:'long',day:'numeric'}):'';
    const introPhoto=curGrp.photo?`<img src="${curGrp.photo}" style="width:100%;height:100%;object-fit:cover;">`:ic('house','1em');
    el('grpB').innerHTML=`<div class="card" style="text-align:center;margin:10px auto;max-width:320px;">
      <div style="width:84px;height:84px;border-radius:50%;overflow:hidden;background:#e67e22;display:flex;align-items:center;justify-content:center;font-size:38px;color:#fff;margin:0 auto 12px;">${introPhoto}</div>
      <b style="font-size:16px;display:block;">${esc(curGrp.name)}</b>
      ${groupData.description?`<p style="font-size:13px;color:var(--sub);margin-top:8px;">${esc(groupData.description)}</p>`:''}
      ${owner?`<p style="font-size:12px;color:var(--sub);margin-top:8px;cursor:pointer;" onclick="openProfile('${owner.uid}')">${ic('crown','1em','#e67e22')} ${t('group_created_by')}: <b style="color:var(--txt);">${esc(owner.name||'')}</b></p>`:''}
      ${createdStr?`<p style="font-size:11px;color:var(--sub);margin-top:4px;">${ic('calendar','1em')} ${createdStr}</p>`:''}
    </div>`;
    setTimeout(()=>setupVoiceSwipe('gSendB',startGVoice,stopAndSendGVoice,cancelGVoice),100);
    if(grpUnsub){grpUnsub();grpUnsub=null;}
    if(grpPresenceUnsub){grpPresenceUnsub();grpPresenceUnsub=null;}
    grpPresenceUnsub=gref.onSnapshot(gs2=>{const data=gs2.data()||groupData;renderGroupPresence(data);},e=>console.warn('Group presence unavailable:',e?.message||e));
    // Use the real server timestamp, not the legacy display-hour field.
    grpUnsub=db.collection('groups').doc(postId).collection('messages').orderBy('createdAt','asc').limitToLast(50).onSnapshot(sn=>{
      const mb=el('grpB');
      sn.docChanges().forEach(change=>{
        if(change.type==='removed'){const ex=mb.querySelector(`.bw[data-id="${change.doc.id}"]`);if(ex)ex.remove();return;}
        const m={id:change.doc.id,...change.doc.data()};
        const bbl=buildBbl(m,true);if(!bbl)return;
        const tmp=document.createElement('div');tmp.innerHTML=bbl;
        const node=tmp.firstElementChild;if(!node)return;
        if(change.type==='added'){const ex=mb.querySelector(`.bw[data-id="${m.id}"]`);if(!ex)mb.appendChild(node);}
        else if(change.type==='modified'){const ex=mb.querySelector(`.bw[data-id="${m.id}"]`);if(ex)ex.replaceWith(node);else mb.appendChild(node);}
      });
      mb.scrollTop=mb.scrollHeight;
    },e=>{
      console.warn('Group messages listener; retrying:',e?.code||e?.message||e);
      if(grpUnsub){grpUnsub();grpUnsub=null;}
      setTimeout(()=>{if(curGrp?.id===postId)openGroup(postId,name);},1200);
    });
  }catch(e){showToast(t('group_unavailable'));}
  showOv(false);
}
function closeGroup(){
  if(curGrp&&CU){clearTimeout(gTypDebounce);void clearPresenceState('group',curGrp.id);}
  el('gTypebar').style.display='none';el('groupW').style.display='none';
  if(grpUnsub){grpUnsub();grpUnsub=null;}if(grpPresenceUnsub){grpPresenceUnsub();grpPresenceUnsub=null;}
  curGrp=null;closeGStickers();clearSelection();
  consumeModalState();
}
async function sendGMsg(){
  const inp=el('gIn');if(!inp.value.trim()||!curGrp)return;
  if(!(await groupWriteAllowed()))return;
  const text=inp.value.trim();inp.value='';
  clearTimeout(gTypDebounce);void setPresenceState('group',curGrp.id,'typing',false);
  // Reset button correctly to microphone.
  setMicIcon('gSendIcon');
  const msgRef=db.collection('groups').doc(curGrp.id).collection('messages').doc();
  const md={type:'text',text,senderUid:CU.uid,senderName:MP?.name||'Me',senderPhoto:myPho||'',time:messageTime(),createdAt:firebase.firestore.FieldValue.serverTimestamp()};
  insertPendingBubble({...md,id:msgRef.id},true);
  try{await msgRef.set(md);}
  catch(e){document.querySelector(`.bw[data-id="${msgRef.id}"]`)?.remove();showToast('❌ '+e.message);}
}// ── BUILD BUBBLE ──
let selectedMsgs=new Set(),selMode=false;
function toggleSelectMsg(id,isGrp){
  selMode=true;
  const bw=document.querySelector(`.bw[data-id="${id}"]`);if(!bw)return;
  const isSelf=bw.classList.contains('s');
  const bbl=bw.querySelector('.bbl');
  const btn=bw.querySelector('.selbtn');
  if(selectedMsgs.has(id)){
    selectedMsgs.delete(id);
    bbl.style.outline='none';
    bw.querySelector('.sel-chk')?.remove();
    if(btn){btn.textContent='☐';btn.classList.remove('checked');}
  }else{
    selectedMsgs.add(id);
    bbl.style.outline=`2px solid ${isSelf?'rgba(255,255,255,.6)':'#1565c0'}`;
    if(btn){btn.textContent='☑';btn.classList.add('checked');}
    if(!bw.querySelector('.sel-chk')){
      const chk=document.createElement('div');
      chk.className='sel-chk';
      chk.textContent='✔';
      chk.style.cssText=`position:absolute;top:-8px;${isSelf?'left:-8px':'right:-8px'};width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:bold;z-index:10;background:${isSelf?'#fff':'#1565c0'};color:${isSelf?'#1565c0':'#fff'};`;
      bbl.style.position='relative';
      bbl.appendChild(chk);
    }
  }
  if(selectedMsgs.size>0)renderSelTop(isGrp);else clearSelection();
}
function clearSelection(){
  selectedMsgs.clear();selMode=false;
  document.querySelectorAll('.bbl').forEach(b=>{b.style.outline='none';});
  document.querySelectorAll('.sel-chk').forEach(c=>c.remove());
  document.querySelectorAll('.selbtn').forEach(b=>{b.textContent='☐';b.classList.remove('checked');});
  document.getElementById('selBar')?.remove();
  document.getElementById('selTop')?.remove();
  closeDeleteDialog();
}
const SEL_ICONS={
  back:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
  search:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  trash:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
  dots:'<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>'
};
// Selection mode replaces the top bar: back, number selected, search, delete, more.
function renderSelTop(isGrp){
  const win=el(isGrp?'groupW':'chatW'),hdr=win?.querySelector('.chdr');
  if(!hdr)return;
  let bar=document.getElementById('selTop');
  if(!bar){bar=document.createElement('div');bar.id='selTop';hdr.style.position='relative';hdr.appendChild(bar);}
  bar.innerHTML=`<button class="sel-ic" onclick="clearSelection()" aria-label="Back">${SEL_ICONS.back}</button>
    <span class="sel-count">${selectedMsgs.size}</span><span style="flex:1"></span>
    ${isGrp?'':`<button class="sel-ic" onclick="toggleCS()" aria-label="Search">${SEL_ICONS.search}</button>`}
    <button class="sel-ic" onclick="openDeleteDialog(${isGrp})" aria-label="Delete">${SEL_ICONS.trash}</button>
    <button class="sel-ic" onclick="selMoreMenu()" aria-label="More">${SEL_ICONS.dots}</button>`;
}
function selMoreMenu(){/* options for the three dots will be added later */}
function closeDeleteDialog(){document.getElementById('delDlg')?.remove();}
// WhatsApp-style dialog, in the message bubble colour. "Delete for everyone" is offered only
// when every selected message was sent by this user; recipients only get "Delete for me".
function openDeleteDialog(isGrp){
  closeDeleteDialog();
  const ids=[...selectedMsgs];if(!ids.length)return;
  const allMine=ids.every(id=>document.querySelector(`.bw[data-id="${id}"]`)?.classList.contains('s'));
  const many=ids.length>1;
  const d=document.createElement('div');d.id='delDlg';
  const bubble=document.querySelector(isGrp?'#grpB .bbl.s':'#msgB .bbl.s');
  const bubbleBg=bubble?getComputedStyle(bubble).backgroundColor:'';
  d.innerHTML=`<div class="deldlg-card${isGrp?' grp':''}"${bubbleBg?` style="background:${bubbleBg};"`:''}>
    <p class="deldlg-title">${many?aT('Delete messages?','Supprimer les messages ?'):aT('Delete message?','Supprimer le message ?')}</p>
    <div class="deldlg-actions">
      ${allMine?`<button onclick="execDelMsgs('everyone',${isGrp})">${aT('Delete for everyone','Supprimer pour tous')}</button>`:''}
      <button onclick="execDelMsgs('me',${isGrp})">${aT('Delete for me','Supprimer pour moi')}</button>
      <button onclick="closeDeleteDialog()">${aT('Cancel','Annuler')}</button>
    </div></div>`;
  d.addEventListener('click',e=>{if(e.target===d)closeDeleteDialog();});
  document.body.appendChild(d);
}
async function deleteSelectedMsgs(isGrp,scope){
  if(!scope){openDeleteDialog(isGrp);return;}
  await execDelMsgs(scope,isGrp);
}
function summaryFromMsg(m){
  const type=m.type||'text';
  let lastMsg=m.text||'';
  if(type==='image')lastMsg='__photo__';
  else if(type==='video')lastMsg='__video__';
  else if(type==='audio')lastMsg='__audio__';
  else if(type==='voice')lastMsg='__voice__';
  else if(type==='doc')lastMsg='__doc__:'+(m.name||'');
  else if(type==='gdrive')lastMsg='__gdrive__';
  const ms=messageMillis(m.time)||messageMillis(m.createdAt)||0;
  return {lastMsg,lastTime:displayMessageTime(ms)||'',lastMessageAt:ms,lastSenderUid:m.senderUid||'',lastVoiceDur:type==='voice'?(m.dur||''):'',lastMessageId:m.id||''};
}
// After a deletion the conversation list must show the newest message that is still there.
// Deleted for everyone -> the shared summary changes. Deleted for me -> only my own list changes.
async function refreshChatSummaryAfterDelete(cid,other){
  try{
    const me=CU.uid,chatRef=db.collection('chats').doc(cid);
    const snap=await chatRef.collection('messages').orderBy('createdAt','desc').limit(30).get();
    const msgs=snap.docs.map(d=>({id:d.id,...d.data()})).filter(m=>!m.deletedForAll);
    const newestShared=msgs[0]||null;
    const newestMine=msgs.find(m=>!(m.deletedFor&&m.deletedFor[me]))||null;
    const blank={lastMsg:'',lastTime:'',lastMessageAt:0,lastSenderUid:'',lastVoiceDur:'',lastMessageId:''};
    const cur=(await chatRef.get()).data()||{};
    const upd={};
    const shared=newestShared?summaryFromMsg(newestShared):blank;
    if(String(cur.lastMessageId||'')!==String(shared.lastMessageId||'')||Number(cur.lastMessageAt||0)!==Number(shared.lastMessageAt||0))Object.assign(upd,shared);
    // Messages I sent that the other person had not read yet no longer count as unread for them.
    const rdOther=Number((cur.readUpTo||{})[other]||0);
    const stillUnread=msgs.filter(m=>m.senderUid===me&&(messageMillis(m.time)||0)>rdOther).length;
    const curUnread=Number((cur.unread||{})[other]||0);
    if(curUnread>stillUnread)upd['unread.'+other]=stillUnread;
    const myView=newestMine?summaryFromMsg(newestMine):blank;
    if((newestMine&&newestShared&&newestMine.id!==newestShared.id)||(!newestMine&&newestShared))upd['lastFor.'+me]=myView;
    else upd['lastFor.'+me]=firebase.firestore.FieldValue.delete();
    if(Object.keys(upd).length)await chatRef.update(upd);
  }catch(e){console.warn('summary refresh after delete:',e?.code||e?.message||e);}
}
async function execDelMsgs(scope,isGrp){
  closeDeleteDialog();
  const ids=[...selectedMsgs];
  if(!ids.length)return;
  if(scope==='everyone'){
    const notMine=ids.some(id=>!document.querySelector(`.bw[data-id="${id}"]`)?.classList.contains('s'));
    if(notMine){showToast(aT('You can only delete your own messages for everyone.','Vous ne pouvez supprimer pour tous que vos propres messages.'));return;}
  }
  // "Delete for me" hides the bubbles at once so the interface feels instant.
  if(scope==='me')ids.forEach(id=>document.querySelector(`.bw[data-id="${id}"]`)?.remove());
  const failed=[];
  const cid=(!isGrp&&curChat)?getCID(CU.uid,curChat.uid):null,other=(!isGrp&&curChat)?curChat.uid:null;
  for(const id of ids){
    try{
      let ref=null;
      if(!isGrp&&curChat)ref=db.collection('chats').doc(cid).collection('messages').doc(id);
      else if(isGrp&&curGrp)ref=db.collection('groups').doc(curGrp.id).collection('messages').doc(id);
      if(!ref)continue;
      if(scope==='everyone'){
        try{await ref.delete();}
        catch(e1){
          // If the document cannot be removed, blank it and flag it: every client hides flagged messages.
          await ref.update({deletedForAll:true,text:'',data:'',name:''});
        }
        document.querySelector(`.bw[data-id="${id}"]`)?.remove();
        if(!isGrp){pendingPrivateMessages[cid]?.delete(id);window._privateMsgForget?.(id);}
      }else await ref.update({['deletedFor.'+CU.uid]:true});
    }catch(e){console.log(e);failed.push(e?.code||e?.message||'error');}
  }
  clearSelection();
  if(cid&&other)void refreshChatSummaryAfterDelete(cid,other);
  if(failed.length)showToast('❌ Could not delete '+failed.length+' message(s): '+failed[0]);
  else showToast(scope==='everyone'?'Deleted for everyone':'Deleted for you');
}
// ── FILE DOWNLOAD / OPEN ──
const _dlBlobs=Object.create(null);
function _dlDone(id){try{return localStorage.getItem('sl_dl_'+id)==='1';}catch(e){return false;}}
const DL_ARROW='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z"/></svg>';
function docActions(m,self){
  const id=m.id,openBtn=`<button class="mabtn op" onclick="openDoc('${id}')">${t('file_open')||'Ouvrir'}</button>`;
  // Sender: only "Open". Receiver: download arrow -> progress ring -> "Open".
  if(self)return `<div class="mar">${openBtn}</div>`;
  if(_dlDone(id)||_dlBlobs[id])return `<div class="mar" id="dlbox_${id}">${openBtn}</div>`;
  return `<div class="mar" id="dlbox_${id}"><button class="dlring" id="dlbtn_${id}" onclick="downloadDoc('${id}')" aria-label="Télécharger">${DL_ARROW}<svg class="dlring-svg" viewBox="0 0 36 36"><circle class="dlring-bg" cx="18" cy="18" r="16"/><circle class="dlring-fg" id="dlfg_${id}" cx="18" cy="18" r="16"/></svg></button></div>`;
}
function mediaActions(m,self,kind){
  const id=m.id;
  const openBtn=`<button class="mabtn op" onclick="openFile('${id}')">${t('file_open')||'Open'}</button>`;
  // Keep the same behavior as document bubbles: sender can open; receiver downloads first.
  if(self)return `<div class="mar">${openBtn}</div>`;
  // Video, receiver side: the same visible "Download" button as photos and music.
  if(kind==='video'&&m.data)return `<div class="mar" style="margin-top:6px;"><button class="mabtn dl" onclick="dlM('${esc(m.data)}','${esc(m.name||'video.mp4')}')">⬇ Download</button></div>`;
  if(_dlDone(id)||_dlBlobs[id])return `<div class="mar" id="dlbox_${id}">${openBtn}</div>`;
  return `<div class="mar" id="dlbox_${id}"><button class="dlring" id="dlbtn_${id}" onclick="downloadDoc('${id}')" aria-label="Download">${DL_ARROW}<svg class="dlring-svg" viewBox="0 0 36 36"><circle class="dlring-bg" cx="18" cy="18" r="16"/><circle class="dlring-fg" id="dlfg_${id}" cx="18" cy="18" r="16"/></svg></button></div>`;
}
function _msgFileInfo(id){
  const bw=document.querySelector(`.bw[data-id="${id}"]`);
  const box=bw?.querySelector('[data-file-url]');
  return {url:box?.dataset.fileUrl||'',name:box?.dataset.fileName||'file',kind:box?.dataset.fileKind||'doc'};
}
function markMsgOpened(id){
  if(!id||!CU||!curChat)return;
  const bw=document.querySelector(`.bw[data-id="${id}"]`);
  if(!bw||bw.classList.contains('s')||bw.dataset.opened==='1')return;
  bw.dataset.opened='1';
  db.collection('chats').doc(getCID(CU.uid,curChat.uid)).collection('messages').doc(id)
    .update({seen:true,openedAt:Date.now()}).catch(()=>{});
}
function _setRing(id,p){
  const fg=el('dlfg_'+id);if(!fg)return;
  const C=2*Math.PI*16;fg.style.strokeDasharray=C;
  fg.style.strokeDashoffset=C*(1-Math.max(0,Math.min(1,p)));
}
function _dlFinished(id){
  try{localStorage.setItem('sl_dl_'+id,'1');}catch(e){}
  const box=el('dlbox_'+id);
  if(box)box.innerHTML=`<button class="mabtn op" onclick="openFile('${id}')">${t('file_open')||'Open'}</button>`;
}
async function downloadDoc(id){
  const {url,name}=_msgFileInfo(id);if(!url)return;
  const btn=el('dlbtn_'+id);if(!btn||btn.classList.contains('busy'))return;
  btn.classList.add('busy');_setRing(id,0.05);
  try{
    const r=await fetch(url);
    if(!r.ok)throw new Error('HTTP '+r.status);
    const total=Number(r.headers.get('content-length'))||0;
    const reader=r.body&&r.body.getReader?r.body.getReader():null;
    let blob;
    if(reader){
      const chunks=[];let got=0;
      for(;;){const {done,value}=await reader.read();if(done)break;chunks.push(value);got+=value.length;_setRing(id,total?got/total:Math.min(.9,got/5e6));}
      blob=new Blob(chunks,{type:r.headers.get('content-type')||'application/octet-stream'});
    }else blob=await r.blob();
    _dlBlobs[id]=blob;
    const href=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();
    setTimeout(()=>{a.remove();URL.revokeObjectURL(href);},1500);
    _setRing(id,1);setTimeout(()=>_dlFinished(id),250);
  }catch(e){
    // CORS / network: fall back to the browser's own download, still showing the ring.
    console.warn('download via fetch failed:',e?.message||e);
    _setRing(id,1);dlM(url,name);setTimeout(()=>_dlFinished(id),900);
  }
}
function openFile(id){
  const {url,kind}=_msgFileInfo(id);
  if(!url)return;
  if(kind==='doc')return openDoc(id);
  openM(url,kind,id);
}
function openDoc(id){
  const {url}=_msgFileInfo(id);if(!url)return;
  markMsgOpened(id);
  const blob=_dlBlobs[id];
  if(blob){window.open(URL.createObjectURL(blob),'_blank');return;}
  openM(url,'doc',id);
}

// ── DIRECT MEDIA SEND ──
// Nothing is written to Firestore until the file is uploaded, so nobody ever
// sees an empty "sending" bubble. The sender gets an immediate local bubble
// built from the real file (playable / viewable), replaced by the final message.
let _storageDownUntil=0;
async function storageUploadSafe(file,folder){
  if(Date.now()<_storageDownUntil)return null;
  const r=await uploadToFirebaseStorage(file,folder);
  if(!r?.url)_storageDownUntil=Date.now()+5*60*1000; // skip a broken Storage for 5 min
  return r;
}
async function uploadFileSmart(kind,file){
  if(kind==='voice'){
    const url=await uploadCloud(file,'audio',true);
    if(url)return {url,storage:'cloudinary'};
    if(Date.now()>=_storageDownUntil){
      try{const u=await uploadVoiceToFirebase(file);if(u)return {url:u,storage:'firebase-storage'};}
      catch(e){_storageDownUntil=Date.now()+5*60*1000;console.warn('voice storage fallback:',e?.message||e);}
    }
    const inline=await readVoiceAsDataUrl(file);
    return inline?{url:inline,storage:'firestore-inline'}:null;
  }
  if(kind==='audio'){
    const url=await uploadCloud(file,'audio',true);
    if(url)return {url,storage:'cloudinary'};
    const s=await storageUploadSafe(file,'audio');
    return s?.url?s:null;
  }
  if(kind==='image'){
    const url=await uploadCloud(file,'image',true);
    return url?{url,storage:'cloudinary'}:null;
  }
  const primary=await storageUploadSafe(file,kind==='doc'?'documents':'videos');
  if(primary?.url)return primary;
  const alt=await uploadCloud(file,kind==='doc'?'doc':'video',true);
  return alt?{url:alt,storage:'cloudinary'}:null;
}
async function sendMediaDirect(o){
  const {dest,kind,file}=o;
  const isG=dest==='g';
  if(!CU||(isG&&!curGrp)||(!isG&&!curChat))return false;
  const cid=isG?null:getCID(CU.uid,curChat.uid),toUid=isG?null:curChat.uid;
  const col=isG?db.collection('groups').doc(curGrp.id).collection('messages'):db.collection('chats').doc(cid).collection('messages');
  const msgRef=col.doc();
  const blobUrl=URL.createObjectURL(o.previewFile||file);
  const fields={type:kind,...(o.fields||{})};
  const who={senderUid:CU.uid,senderName:MP?.name||(isG?'Me':''),seen:false,...(isG?{senderPhoto:myPho||''}:{})};
  const local={...who,...fields,time:messageTime(),data:blobUrl,status:'sending',createdAt:firebase.firestore.FieldValue.serverTimestamp(),id:msgRef.id};
  if(!isG){(pendingPrivateMessages[cid]||(pendingPrivateMessages[cid]=new Map())).set(msgRef.id,local);}
  insertPendingBubble(local,isG);
  const dropLocal=()=>{
    if(!isG)pendingPrivateMessages[cid]?.delete(msgRef.id);
    document.querySelector(`.bw[data-id="${msgRef.id}"]`)?.remove();
  };
  try{
    const up=o.uploadFile?await o.uploadFile:file;
    const result=await uploadFileSmart(kind,up);
    if(!result?.url){
      console.warn('Upload failed:',[uploadToFirebaseStorage.lastError,uploadCloud.lastError].filter(Boolean).join(' · '));
      dropLocal();showToast('❌ Échec de l’envoi. Vérifiez votre connexion et réessayez.');return false;
    }
    const final={...who,...fields,time:messageTime(),data:result.url,status:'sent',storage:result.storage,createdAt:firebase.firestore.FieldValue.serverTimestamp()};
    if(isG)await msgRef.set(final);
    else await writePrivateMessageAndSummary(cid,toUid,msgRef,final,o.lastLabel,{lastMessageId:msgRef.id,...(o.summaryExtra||{})});
    refreshPendingBubble({...final,id:msgRef.id},isG);
    setTimeout(()=>URL.revokeObjectURL(blobUrl),60000);
    return true;
  }catch(e){
    console.warn('sendMediaDirect:',e?.message||e);
    dropLocal();showToast('❌ Échec de l’envoi. Réessayez.');return false;
  }
}

const pendingMedia={};
function insertPendingBubble(m,isGrp){
  const box=el(isGrp?'grpB':'msgB');
  if(!box||box.querySelector(`.bw[data-id="${m.id}"]`))return;
  const tmp=document.createElement('div');tmp.innerHTML=buildBbl(m,isGrp);
  const node=tmp.firstElementChild;
  if(node){box.appendChild(node);box.scrollTop=box.scrollHeight;}
}
function refreshPendingBubble(m,isGrp,attempt=0){
  const old=document.querySelector(`.bw[data-id="${m.id}"]`);
  if(!old){
    if(attempt<8)setTimeout(()=>refreshPendingBubble(m,isGrp,attempt+1),50*(attempt+1));
    return;
  }
  const tmp=document.createElement('div');tmp.innerHTML=buildBbl(m,isGrp);
  const next=tmp.firstElementChild;if(next)old.replaceWith(next);
}
function buildBbl(m,isGrp){
  if(m.deletedForAll)return '';
  if(m.deletedFor&&m.deletedFor[CU?.uid])return '';
  const self=m.senderUid===CU?.uid,side=self?'s':'o';
  const type=m.type||'text';
  const pendingSrc=pendingMedia[m.id]||'';
  const nameTag=isGrp&&!self?`<div class="bname" onclick="openProfile('${e2(m.senderUid||'')}')" style="cursor:pointer;display:flex;align-items:center;gap:5px;">${m.senderPhoto?`<img src="${esc(m.senderPhoto)}" style="width:18px;height:18px;border-radius:50%;object-fit:cover;flex-shrink:0;">`:'<span style="width:18px;height:18px;border-radius:50%;background:rgba(0,0,0,.15);display:inline-flex;align-items:center;justify-content:center;font-size:9px;flex-shrink:0;">👤</span>'}<span>${esc(m.senderName||'')}</span></div>`:'';
  const repBtn='';
  const rq=m.replyTo?`<div class="rq">↩ <b>${esc(m.replyTo.senderName)}</b>: ${esc(m.replyTo.text)}</div>`:'';
  // Ticks exist only on the sender's own messages: one grey = sent, two grey = delivered, two blue = read.
  const rState=self?receiptState(m,isGrp):'sent';
  const tickLbl=rState==='read'?` <span class="seenlbl">${t('msg_seen')}</span>`:'';
  const receipt=self&&type==='text'?`<div class="receipt" data-rkind="text"><span data-tick="label">${tickMarkup(rState)}${tickLbl}</span></div>`:'';
  const mediaReceipt=self?`<div class="receipt" data-rkind="media"><span data-tick="label">${tickMarkup(rState)}${tickLbl}</span></div>`:'';
  const rc=m.reactions||{},ec={};
  Object.values(rc).flat().forEach(e=>{ec[e]=(ec[e]||0)+1;});
  const rcHtml=Object.keys(ec).length?`<div style="display:flex;flex-wrap:wrap;gap:2px;margin-top:3px;">${Object.entries(ec).map(([e,c])=>`<button onclick="toggleReact('${m.id}','${e}','${isGrp?'g':'p'}')" style="background:rgba(255,255,255,.2);border:none;border-radius:10px;padding:1px 6px;font-size:12px;cursor:pointer;">${e} ${c}</button>`).join('')}</div>`:'';
  let inner='';
  if(type==='text'){
    const urlReg=/(https?:\/\/[^\s]+)/g;
    const rawText=m.text||'';
    const urls=rawText.match(urlReg)||[];
    let textHtml=esc(rawText).replace(/(https?:\/\/[^\s]+)/g,'');
    textHtml=textHtml.trim();
    let linkCards='';
    urls.forEach(url=>{
      let icon='🔗',label='Open Link';
      if(url.includes('drive.google.com')){icon='📁';label='Google Drive';}
      else if(url.includes('docs.google.com')){icon='📄';label='Google Docs';}
      else if(url.includes('youtube.com')||url.includes('youtu.be')){icon='▶️';label='YouTube Video';}
      else if(url.includes('dropbox.com')){icon='📦';label='Dropbox File';}
      else if(url.includes('onedrive')||url.includes('1drv.ms')){icon='☁️';label='OneDrive File';}
      else if(url.endsWith('.pdf')){icon='📕';label='PDF Document';}
      else if(url.includes('github.com')){icon='💻';label='GitHub';}
      linkCards+=`<a href="${url}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.15);border-radius:10px;padding:8px 10px;margin-top:5px;text-decoration:none;color:inherit;"><span style="font-size:20px;">${icon}</span><div style="flex:1;overflow:hidden;"><div style="font-size:12px;font-weight:bold;">${label}</div><div style="font-size:10px;opacity:.7;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(url)}</div></div><span style="font-size:14px;">↗</span></a>`;
    });
    const textPart=textHtml?'<div>'+textHtml+'</div>':'';
    inner=`${nameTag}${rq}${textPart}${linkCards}${!isGrp?`<div class="mar">${repBtn}</div>`:''} ${rcHtml}${receipt}`;
  }
  else if(type==='image'){
    if(!m.data){
      inner = pendingSrc
        ? `${nameTag}${rq}<img src="${pendingSrc}" style="max-width:100%;max-height:320px;width:auto;height:auto;object-fit:contain;border-radius:8px;display:block;background:#000;opacity:.82;">${rcHtml}`
        : `${nameTag}${rq}<div style="padding:12px;border-radius:8px;background:rgba(0,0,0,0.1);text-align:center;min-width:150px;"><div style="font-size:20px;">🖼️</div></div>${rcHtml}`;
    } else {
      inner = `${nameTag}${rq}
        <img src="${m.data}" onclick="openM('${m.data}','image','${m.id}')" style="max-width:100%;max-height:320px;width:auto;height:auto;object-fit:contain;border-radius:8px;display:block;background:#000;">
        ${self?'':`<div class="mar" style="margin-top:6px;"><button class="mabtn dl" onclick="dlM('${esc(m.data)}','photo.jpg')">⬇ Download</button></div>`}
        ${rcHtml}${mediaReceipt}`;
    }
  }
  else if(type==='video'){
    const videoName=m.name||'video.mp4';
    if(m.status==='failed'){inner=`${nameTag}${rq}<div style="padding:12px;border-radius:8px;background:rgba(231,76,60,.12);border:1px solid rgba(231,76,60,.35);text-align:center;min-width:180px;color:#e74c3c;font-size:11px;">${t('video_failed')}</div>${rcHtml}`;}
    else if(!m.data){inner=pendingSrc?`${nameTag}${rq}<video src="${pendingSrc}" controls muted preload="metadata" style="max-width:200px;border-radius:8px;display:block;margin-top:3px;opacity:.82;"></video>${rcHtml}`:`${nameTag}${rq}<div style="padding:12px;border-radius:8px;background:rgba(0,0,0,0.1);text-align:center;min-width:150px;"><div style="font-size:20px;">🎥</div></div>${rcHtml}`;}
    else inner=`${nameTag}${rq}<div data-file-url="${esc(m.data)}" data-file-name="${esc(videoName)}" data-file-kind="video"><video src="${esc(m.data)}" controls preload="none" onplay="markMsgOpened('${m.id}')" style="max-width:200px;border-radius:8px;display:block;margin-top:3px;"></video></div>${mediaActions(m,self,'video')}${rcHtml}${mediaReceipt}`;
  }
else if((type==='voice'||type==='audio')&&m.data&&m.status!=='failed'){
  // Voice / audio: inside the normal message bubble. Play button and waveform share one line;
  // duration, time and ticks sit under the waveform. The round slot shows the sender's photo
  // (voice, with a small mic) or a music note (audio file).
  const isVoiceMsg=type==='voice';
  const leftText=m.dur||(isVoiceMsg?'0:00':t('audio_label'));
  const sp=m.senderPhoto||(self?myPho:(allUsers.find(u=>u.uid===m.senderUid)?.photo||''));
  const av=isVoiceMsg
    ?(sp?`<img src="${esc(sp)}" alt="">`:`<span class="vavph">${ic('user','60%')}</span>`)
    :`<span class="vavph music"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></span>`;
  const micBadge=isVoiceMsg?`<span class="vmic"><svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1 1.93c-3.94-.49-7-3.85-7-7.93H2c0 4.97 3.52 9.1 8 9.8V22h4v-4.27c4.48-.7 8-4.83 8-9.8h-2c0 4.08-3.06 7.44-7 7.93V15h-2v.93z"/></svg></span>`:'';
  const bars=voiceBarsFor(m.id).map(h=>`<i style="height:${h}%"></i>`).join('');
  const dlBtn=(!isVoiceMsg&&!self)?`<div class="mar" style="margin-top:6px;"><button class="mabtn dl" onclick="dlM('${esc(m.data)}','audio.mp3')">⬇ Download</button></div>`:'';
  inner=`${nameTag}<div class="vmsg" id="vp_${m.id}" data-voice-src="${esc(m.data)}">
    <div class="vav">${av}${micBadge}</div>
    <div class="vcol">
      <div class="vline">
        <button class="vpbtn vplain" data-voice-src="${esc(m.data)}" onclick="toggleVP('${m.id}')" aria-label="Play">${VOICE_PLAY_ICON}</button>
        <div class="vprog" id="vbar_${m.id}" onclick="seekVP(event,'${m.id}')" ontouchstart="seekVP(event,'${m.id}')"><div class="vwave" id="vwave_${m.id}">${bars}</div><span class="vdot" id="vdot_${m.id}"></span></div>
      </div>
      <div class="vmeta"><span class="vdur" id="vdur_${m.id}">${leftText}</span><span class="vright"><span class="vtm">${displayMessageTime(m.time)}</span>${self?`<span data-tick="1">${tickMarkup(rState)}</span>`:''}</span></div>
    </div>
  </div>${dlBtn}${rcHtml}`;
}
else if(type==='audio' || type==='voice'){
  const isVoice = type === 'voice';
  const vBlue = '#2196f3', vOrange = '#e67e22';
  const vBubbleBg = isGrp
    ? (self ? 'linear-gradient(135deg,#e67e22,#f39c12)' : 'rgba(230,126,34,.13)')
    : (self ? 'linear-gradient(135deg,#1565c0,#1e88e5)' : 'rgba(30,136,229,.13)');
  const vAccent = isGrp ? vOrange : vBlue;
  const vWaveColor = self ? '#ffffff' : vAccent;   // WHITE when you sent it
  const vPlayedColor = isGrp ? '#ffd7ad' : '#4fc3f7';
  const playBtnBg = self ? 'rgba(255,255,255,0.25)' : vAccent;
  const playShadow = isGrp ? 'rgba(230,126,34,.4)' : 'rgba(33,150,243,.4)';
  const durLabel = m.dur || '0:00';
  const label = isVoice ? (t('voice_message') || 'Voice') : (t('audio_label') || 'Music');

  const waveSVG = `<svg viewBox="0 0 120 32" width="110" height="28" style="flex:1;min-width:80px;" preserveAspectRatio="none">
    ${[3,5,9,7,12,16,20,14,22,26,30,24,28,32,26,22,28,24,20,26,18,14,20,12,16,10,8,12,6,8]
      .map((h,i)=>{
        const x=2+i*4, bh=Math.max(4,h), y=(32-bh)/2;
        return `<rect x="${x}" y="${y}" width="2.6" height="${bh}" rx="1.3" fill="${vWaveColor}" opacity="${0.55+h/70}"/>`;
      }).join('')}
  </svg>`;

  let voiceReceipt = '';
  if(self && isVoice){
    if(m.voicePlayed) voiceReceipt = `<span style="font-size:11px;color:${vPlayedColor};margin-left:4px;font-weight:bold;" data-vreceipt="1">✓✓</span>`;
    else voiceReceipt = `<span data-vreceipt="1" style="font-size:11px;color:rgba(255,255,255,.7);margin-left:4px;">✓</span>`;
  }

  if(m.status==='failed'){
    inner=`${nameTag}<div class="vbub" id="vp_${m.id}" style="min-width:220px;gap:10px;background:rgba(231,76,60,.12);border:1px solid rgba(231,76,60,.35);border-radius:16px;padding:10px 14px;">
      <div style="width:38px;height:38px;border-radius:50%;background:#e74c3c;color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:18px;">!</div>
      <div style="flex:1;"><div style="font-size:11px;color:#e74c3c;font-weight:600;">${t('voice_failed_title')||'Failed'}</div></div>
    </div>${rcHtml}`;
  }
  else if(!m.data){
    inner=`${nameTag}<div class="vbub" id="vp_${m.id}" style="min-width:220px;gap:10px;background:${vBubbleBg};border-radius:16px;padding:10px 14px;">
      <div style="flex:1;display:flex;align-items:center;gap:10px;"><span class="vload"></span><span class="vdur">${durLabel}</span></div>
    </div>${rcHtml}`;
  }
  else{
    inner=`${nameTag}
      <div class="vbub" id="vp_${m.id}" style="min-width:230px;gap:10px;align-items:center;background:${vBubbleBg};border-radius:16px;padding:10px 14px;">
        <button class="vpbtn" data-voice-src="${esc(m.data)}" onclick="toggleVP('${m.id}')" style="width:38px;height:38px;border-radius:50%;border:none;background:${playBtnBg};color:#fff;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px ${playShadow};">
          <svg viewBox="0 0 24 24" width="19" height="19" style="display:block;fill:currentColor;"><path d="M8 5v14l11-7z"/></svg>
        </button>
        ${isVoice?'':`<div style="font-size:26px;line-height:1;color:${self?'rgba(255,255,255,.82)':vAccent};flex-shrink:0;">♫</div>`}
        <div style="flex:1;min-width:0;">
          <div class="vprog" id="vbar_${m.id}"
               onclick="seekVP(event,'${m.id}')"
               ontouchstart="seekVP(event,'${m.id}')"
               style="height:30px;display:flex;align-items:center;cursor:pointer;position:relative;touch-action:none;">
            ${waveSVG}
            <div id="vfill_${m.id}" style="position:absolute;left:0;top:0;width:0%;height:100%;background:${self?'rgba(255,255,255,.25)':(isGrp?'rgba(230,126,34,.25)':'rgba(33,150,243,.25)')};border-radius:4px;pointer-events:none;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:3px;">
            <span style="font-size:10px;color:${self?'rgba(255,255,255,.85)':vAccent};font-weight:600;">${label}</span>
            <div style="display:flex;align-items:center;gap:4px;">
              <span class="vdur" id="vdur_${m.id}" style="font-size:11px;color:${self?'rgba(255,255,255,.9)':'var(--txt)'};">${durLabel}</span>
              ${voiceReceipt}
            </div>
          </div>
        </div>
      </div>
      ${(isVoice||self)?'':`<div class="mar" style="margin-top:6px;">
        <button class="mabtn dl" onclick="dlM('${esc(m.data)}','audio.mp3')">⬇ Download</button>
      </div>`}
      ${rcHtml}${mediaReceipt}`;
  }
}
  else if(type==='doc'){
    const ic={'pdf':'📕','zip':'🗜️','ppt':'📊','pptx':'📊','xls':'📗','xlsx':'📗','doc':'📘','docx':'📘'}[m.ext||'']||'📄';
    if(!m.data)inner=`${nameTag}${rq}<div class="dbub"><span style="font-size:22px;">${ic}</span><div style="font-size:11px;word-break:break-all;flex:1;">${esc(m.name||'File')}</div></div>${rcHtml}`;
    else inner=`${nameTag}${rq}<div class="dbub" data-file-url="${esc(m.data)}" data-file-name="${esc(m.name||'file')}"><span style="font-size:22px;">${ic}</span><div style="font-size:11px;word-break:break-all;flex:1;">${esc(m.name||'File')}</div></div>${docActions(m,self)}${rcHtml}${mediaReceipt}`;
  }
  if((type==='voice'||type==='audio')&&voicePlayer&&String(voicePlayerId)===String(m.id))setTimeout(restoreVoiceUI,0);
  return `<div class="bw ${side}" data-id="${m.id}" data-seen="${(m.seen||m.openedAt)?1:0}" data-status="${m.status||''}" data-sender="${esc(m.senderName||'')}" data-time="${messageMillis(m.time)}" data-isgrp="${isGrp}" onclick="if(selMode){var bw=this;toggleSelectMsg(bw.dataset.id,bw.dataset.isgrp==='true')}"><div class="bbl ${side}${(type==='voice'||type==='audio')&&m.data&&m.status!=='failed'?' voice':''}">${inner}<div class="btime">${displayMessageTime(m.time)}</div></div><button class="selbtn" data-id="${m.id}" data-isgrp="${isGrp}" onclick="event.stopPropagation();toggleSelectMsg(this.dataset.id,this.dataset.isgrp==='true')" title="Select">☐</button></div>`;
}
// Long press (600ms) to enter selection mode
let _lpTimer=null,_lpFired=false;
function startLongPress(id,isGrp){
  _lpFired=false;
  _lpTimer=setTimeout(()=>{
    _lpFired=true;
    navigator.vibrate&&navigator.vibrate(50);
    toggleSelectMsg(id,isGrp);
  },600);
}
function moveLongPress(){clearTimeout(_lpTimer);_lpTimer=null;}
function endLongPress(id,isGrp,e){
  clearTimeout(_lpTimer);
  if(_lpFired){e?.preventDefault();e?.stopPropagation();_lpFired=false;}
}
async function toggleReact(id,emoji,dest){
  let ref;
  if(dest==='p'&&curChat)ref=db.collection('chats').doc(getCID(CU.uid,curChat.uid)).collection('messages').doc(id);
  else if(dest==='g'&&curGrp)ref=db.collection('groups').doc(curGrp.id).collection('messages').doc(id);
  if(!ref)return;
  const sn=await ref.get();const rc=sn.data()?.reactions||{};const ur=rc[CU.uid]||[];
  rc[CU.uid]=ur.includes(emoji)?ur.filter(e=>e!==emoji):[...ur,emoji];
  await ref.update({reactions:rc});
}
function openM(src,type,msgId){
  if(msgId)markMsgOpened(msgId);
  if(type==='doc'){
    // Open the file directly. The old Google Docs viewer re-fetched the URL from
    // Google's servers, giving a blank "HTTP ERROR 401" page whenever the host
    // refuses anonymous delivery (e.g. PDFs on Cloudinary).
    const w=window.open(src,'_blank','noopener');
    if(!w)location.href=src;
    return;
  }
  const w=window.open('','_blank');if(!w){showToast('⚠️ Allow popups');return;}
  const body=type==='image'?`<img src="${src}" style="max-width:100%;max-height:100vh;object-fit:contain;">`:type==='video'?`<video src="${src}" controls autoplay style="max-width:100%;max-height:90vh;"></video>`:`<div style="color:#fff;text-align:center;padding:40px;"><h2>Music</h2><audio src="${src}" controls autoplay style="width:min(90vw,420px);"></audio></div>`;
  w.document.write(`<!DOCTYPE html><html><body style="margin:0;background:#111;display:flex;align-items:center;justify-content:center;min-height:100vh;">${body}</body></html>`);w.document.close();
}
function dlM(src,fname){if(!src)return;const a=document.createElement('a');a.href=src;a.download=fname||'file';a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();setTimeout(()=>document.body.removeChild(a),300);}

async function markVoicePlayed(msgId,senderUid){
  if(!curChat||!CU)return;
  try{
    const cid=getCID(CU.uid,curChat.uid);
    const msgRef=db.collection('chats').doc(cid).collection('messages').doc(msgId);
    const snap=await msgRef.get();
    if(!snap.exists)return;
    const data=snap.data();
    if(data.voicePlayed)return; // already marked
    const realSenderUid=senderUid||data.senderUid;
    if(!realSenderUid||realSenderUid===CU.uid)return; // don't notify self
    await msgRef.update({voicePlayed:true});
    msgRef.update({seen:true,openedAt:Date.now()}).catch(()=>{});
    // Notify sender via alerts
    db.collection('notifications').add({toUid:realSenderUid,icon:'🎧',title:'Voice note heard',body:(MP?.name||'Someone')+' played your voice note',read:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()}).catch(()=>{});
  }catch(e){console.log('markVoicePlayed:',e);}
}

// ── GOOGLE DRIVE PICKER ──
function openGDrivePicker(dest){
  const sheet=document.createElement('div');
  sheet.id='driveSheet';
  sheet.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.6);z-index:9999;display:flex;align-items:flex-end;justify-content:center;';
  sheet.innerHTML=`
    <div style="background:var(--card);width:100%;max-width:500px;border-radius:18px 18px 0 0;padding:20px;">
      <p style="font-weight:bold;font-size:15px;text-align:center;margin-bottom:6px;">📁 Share from Google Drive</p>
      <p style="font-size:12px;color:var(--sub);text-align:center;margin-bottom:14px;">Open Google Drive → tap the 3 dots on your file → tap <b>Share</b> → copy the link → paste below.</p>
      <textarea id="driveInp" placeholder="Paste Google Drive link here..." style="width:100%;height:80px;padding:10px;border:1px solid var(--brd);border-radius:10px;font-size:13px;background:var(--inp);color:var(--txt);resize:none;"></textarea>
      <div style="display:flex;gap:8px;margin-top:10px;">
        <button onclick="el('driveSheet').remove()" style="flex:1;padding:12px;border:none;background:var(--bg);color:var(--txt);border-radius:10px;font-size:14px;cursor:pointer;">Cancel</button>
        <button onclick="sendDriveLink('${dest}')" style="flex:1;padding:12px;border:none;background:#1a73e8;color:#fff;border-radius:10px;font-size:14px;font-weight:bold;cursor:pointer;">📤 Send</button>
      </div>
      <button onclick="window.open('https://drive.google.com','_blank')" style="width:100%;padding:11px;margin-top:8px;border:none;background:#e8f0fe;color:#1a73e8;border-radius:10px;font-size:13px;font-weight:bold;cursor:pointer;">🔗 Open Google Drive</button>
    </div>`;
  sheet.addEventListener('click',e=>{if(e.target===sheet)sheet.remove();});
  document.body.appendChild(sheet);
  setTimeout(()=>el('driveInp')?.focus(),300);
}
async function sendDriveLink(dest){
  const link=(el('driveInp')?.value||'').trim();
  if(!link){showToast('❌ Please paste a link first');return;}
  if(!link.startsWith('http')){showToast('❌ Please paste a valid link');return;}
  el('driveSheet')?.remove();
  const t=messageTime();
  try{
    if(dest==='p'&&curChat){
      const cid=getCID(CU.uid,curChat.uid);
      await db.collection('chats').doc(cid).collection('messages').add({type:'text',text:link,senderUid:CU.uid,senderName:MP?.name||'',time:t,seen:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
      await recordPrivateSend(cid,curChat.uid,'__gdrive__');
    }else if(dest==='g'&&curGrp){
      await db.collection('groups').doc(curGrp.id).collection('messages').add({type:'text',text:link,senderUid:CU.uid,senderName:MP?.name||'Me',senderPhoto:myPho||'',time:t,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    }
    showToast('📁 File shared!');
  }catch(e){showToast('❌ '+e.message);}
}

// ── EMOJI REACTIONS (via long-press → react button in reaction bar) ──
function showEP(id,dest,event){curEId=id;curED=dest;const ep=el('emojiP');ep.style.display='block';ep.style.left=Math.min(event.clientX,window.innerWidth-210)+'px';ep.style.top=Math.max(event.clientY-130,10)+'px';}
async function pickEmoji(emoji){
  el('emojiP').style.display='none';
  // If used from keyboard panel: insert into input
  const activeInput=document.activeElement;
  if(activeInput&&(activeInput.id==='mIn'||activeInput.id==='gIn')){
    const pos=activeInput.selectionStart||activeInput.value.length;
    activeInput.value=activeInput.value.slice(0,pos)+emoji+activeInput.value.slice(pos);
    activeInput.setSelectionRange(pos+emoji.length,pos+emoji.length);
    activeInput===el('mIn')?onMsgInput():onGMsgInput();
    return;
  }
  if(!curEId)return;
  await toggleReact(curEId,emoji,curED);
}

// ── CAMERA ──
let gStickerOpen=false;
function toggleGKbSticker(){
  const p=el('gStickerPanel');
  gStickerOpen=!gStickerOpen;
  p.style.display=gStickerOpen?'block':'none';
  closeGMediaPanel();
  if(gStickerOpen)switchGStickerTab('emoji');
}
function closeGStickers(){gStickerOpen=false;el('gStickerPanel').style.display='none';}
function switchGStickerTab(tab){
  ['emoji','stickers','flags','gif'].forEach(t=>{
    const btn=el('gstab_'+t);
    if(btn){btn.style.background=t===tab?'#e67e22':'var(--card)';btn.style.color=t===tab?'#fff':'var(--sub)';}
  });
  const grid=el('gStickerGrid');grid.innerHTML='';
  if(tab==='stickers'){grid.innerHTML=`<div style="text-align:center;padding:20px 12px;color:var(--sub);font-size:13px;"><svg viewBox="0 0 24 24" style="width:40px;height:40px;fill:var(--sub);margin-bottom:8px;"><path d="M2 4.5A2.5 2.5 0 0 1 4.5 2h15A2.5 2.5 0 0 1 22 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15zm2.5-.5a.5.5 0 0 0-.5.5v15a.5.5 0 0 0 .5.5h15a.5.5 0 0 0 .5-.5v-15a.5.5 0 0 0-.5-.5h-15zM9 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm6 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm-7.5 5h9a4.5 4.5 0 0 1-9 0z"/></svg><b>Stickers</b><p style="font-size:11px;opacity:.8;">Stickers sent to you appear here.</p></div>`;return;}
  if(tab==='gif'){grid.innerHTML='<div style="padding:12px;text-align:center;color:var(--sub);font-size:13px;">GIF search coming soon!</div>';return;}
  const items=tab==='flags'?FLAGS:STICKERS;
  items.forEach(s=>{
    const b=document.createElement('button');b.className='sticker-btn';b.textContent=s;
    b.onclick=()=>sendSticker(s);grid.appendChild(b);
  });
}

// ── FILES ──
function pickF(accept,type,dest){fType=type;fDest=dest;const fi=el(dest==='g'?'fGrp':'fPrv');fi.accept=accept;fi.value='';fi.click();}
async function handleF(e, dest) {
  const file = e.target.files[0];
  if (!file) return;

  if (fType === 'image') {
    showImgPreview(file, dest);
    return;
  }

  // Realistic limits for mobile networks
  const MAX_VIDEO = 80 * 1024 * 1024;   // 80 MB
  const MAX_AUDIO = 30 * 1024 * 1024;   // 30 MB
  const MAX_DOC   = 25 * 1024 * 1024;   // 25 MB

  if (fType === 'video' && file.size > MAX_VIDEO) {
    showLargeFilePrompt(file, dest, 'video');
    return;
  }
  if (fType === 'audio' && file.size > MAX_AUDIO) {
    showToast('⚠️ Audio too large. Max 30 MB.');
    return;
  }
  if (fType === 'doc' && file.size > MAX_DOC) {
    showLargeFilePrompt(file, dest, 'doc');
    return;
  }

  // Normal path
  if (fType === 'video') {
    void sendMediaDirect({ dest, kind: 'video', file, lastLabel: '__video__' });
  } else if (fType === 'audio') {
    void sendMediaDirect({ dest, kind: 'audio', file, lastLabel: '__audio__' });
  } else {
    void sendMediaDirect({
      dest,
      kind: 'doc',
      file,
      fields: { name: file.name, ext: file.name.split('.').pop() },
      lastLabel: '__doc__:' + file.name
    });
  }
}

function showLargeFilePrompt(file, dest, kind) {
  const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
  const limit = kind === 'video' ? 80 : 25;

  const title = kind === 'video' ? 'Video too large' : 'Document too large';
  const message = `${title} (${sizeMB} MB).\n\nMaximum recommended: ${limit} MB.\n\nPlease upload the file to Google Drive and share the link instead.`;

  if (confirm(message + '\n\nOpen Google Drive?')) {
    openGDrivePicker(dest);
  } else {
    showToast(`⚠️ File too large (${sizeMB} MB). Max ${limit} MB.`);
  }
}
let _previewFile=null,_previewDest=null;
// Compress image client-side to avoid 10MB limit — max 1000px, quality 0.7
function compressImage(file,maxW=1200,quality=0.75){
  return new Promise(resolve=>{
    const img=new Image(),blobUrl=URL.createObjectURL(file);
    img.onload=()=>{
      URL.revokeObjectURL(blobUrl);
      let w=img.width,h=img.height;
      if(w>maxW){h=Math.round(h*maxW/w);w=maxW;}
      const cv=document.createElement('canvas');cv.width=w;cv.height=h;
      cv.getContext('2d').drawImage(img,0,0,w,h);
      cv.toBlob(blob=>resolve(new File([blob],'photo.jpg',{type:'image/jpeg'})),'image/jpeg',quality);
    };
    img.onerror=()=>{URL.revokeObjectURL(blobUrl);resolve(file);};
    img.src=blobUrl;
  });
}
function showImgPreview(file,dest){
  _previewFile=file;_previewDest=dest;
  const url=URL.createObjectURL(file);
  const modal=document.createElement('div');
  modal.id='imgPreviewModal';
  modal.style.cssText='position:fixed;top:0;left:0;width:100%;height:100%;background:#000;z-index:9990;display:flex;flex-direction:column;';
  modal.innerHTML=`
    <div style="flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden;">
      <img src="${url}" style="width:100%;height:100%;object-fit:contain;">
    </div>
    <div style="background:rgba(0,0,0,.85);padding:16px 20px;display:flex;gap:14px;justify-content:center;align-items:center;flex-shrink:0;">
      <button onclick="cancelPreview()" style="background:var(--btnB);color:#fff;border:none;padding:12px 28px;border-radius:24px;font-size:16px;cursor:pointer;font-weight:bold;">Cancel</button>
      <button onclick="sendPreviewImg()" style="background:var(--btnB);color:#fff;border:none;padding:12px 36px;border-radius:24px;font-size:16px;font-weight:bold;cursor:pointer;box-shadow:0 4px 16px rgba(30,136,229,.35);">Send</button>
    </div>`;
  document.body.appendChild(modal);
}
async function sendPreviewImg(){
  const modal=el('imgPreviewModal');if(modal)modal.remove();
  const file=_previewFile,dest=_previewDest;
  _previewFile=null;_previewDest=null;
  if(!file)return;
  void sendMediaDirect({dest,kind:'image',file,uploadFile:compressImage(file).catch(()=>file),lastLabel:'__photo__'});
}
function cancelPreview(){const m=el('imgPreviewModal');if(m)m.remove();_previewFile=null;_previewDest=null;}

// ── VOICE (Private) ──
// Flow: hold-swipe-up mic → vibrate → start recording (bar appears)
//       release / tap send → stop recording → auto upload & send
let lastHapticAt=0;
function pulseHaptic(pattern=55,target){
  let didVibrate=false;
  const nowMs=Date.now();
  const allowDevicePulse=nowMs-lastHapticAt>80;
  if(allowDevicePulse)lastHapticAt=nowMs;
  try{
    if(allowDevicePulse&&typeof navigator!=='undefined'&&typeof navigator.vibrate==='function'){
      const normalized=Array.isArray(pattern)
        ? pattern.map(v=>Math.max(0,Number(v)||0))
        : Math.max(0,Number(pattern)||0);
      const result=navigator.vibrate(normalized);
      didVibrate=result!==false;
      // A few Android Chromium builds accept only a scalar duration even though
      // the API advertises vibration patterns. Retry once with a short pulse.
      if(result===false&&Array.isArray(normalized))didVibrate=navigator.vibrate(55)!==false;
    }
  }catch(e){}
  // Some Android browsers disable vibration in WebView/PWA contexts; keep a visible
  // press acknowledgement so the gesture is still clear to the user.
  if(target){
    target.classList.remove('haptic-pulse');
    void target.offsetWidth;
    target.classList.add('haptic-pulse');
    setTimeout(()=>target.classList.remove('haptic-pulse'),260);
  }
  return didVibrate;
}
function toggleVoice(){isRec?stopAndSendVoice():startVoice();}
async function startVoice(fromGesture=false){
  if(vFinalizing||isRec)return;
  if(!navigator.mediaDevices||!window.MediaRecorder){showToast('🎙️ Microphone not supported. Use Chrome.');return;}
  voiceTrace('start');
  let pendingPresenceId=null;
  try{
    // Publish before awaiting the microphone permission prompt so the other
    // participant sees recording immediately on Android.
    pendingPresenceId=curChat&&CU?getCID(CU.uid,curChat.uid):null;
    recChatId=pendingPresenceId;
    if(recChatId)void setPresenceState('private',recChatId,'recording',true);
    if(!fromGesture)pulseHaptic(55,el('sendB'));
    voiceTrace('asking-mic');
    const s=await getVoiceStream();
    voiceTrace('got-mic');
    bindRecorderSafety(s,'private');
    const opts=MediaRecorder.isTypeSupported('audio/webm;codecs=opus')?{mimeType:'audio/webm;codecs=opus'}:{};
    mr=new MediaRecorder(s,opts);vCh=[];
    mr.onerror=e=>{console.error('Voice recorder error:',e.error||e);resetRecorderUi('private');showToast('🎙️ Erreur du microphone. Réessayez.');};
    mr.ondataavailable=e=>{if(e.data?.size>0)vCh.push(e.data);};
    mr.start(200);isRec=true;vSec=0;vStartAt=Date.now();
    voiceTrace('recording');
    recChatId=pendingPresenceId;
    void keepVoiceScreenOn();
    el('sendB').classList.remove('voice-pending');
    // The direct pre-await pulse above is the reliable start feedback.
    // Button → blue recording state
    el('sendB').classList.add('rec');el('sendB').style.background='#1976d2';
    el('recordFloatB')?.classList.remove('is-visible');el('recordFloatB')?.style.setProperty('--voice-float-y','0px');
    el('sendIcon').innerHTML='<path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>';
    el('vbar').style.display='flex';
    drawBars('vWave',()=>isRec,'#1976d2');
    const refreshVoiceTimer=()=>{vSec=Math.max(0,Math.floor((Date.now()-vStartAt)/1000));const mm=Math.floor(vSec/60),ss=vSec%60;el('vTimer').textContent=mm+':'+(ss<10?'0':'')+ss;};
    refreshVoiceTimer();
    vInt=setInterval(refreshVoiceTimer,250);
    // Safety limit prevents a background recorder from consuming the mobile
    // microphone indefinitely if Android loses the pointer-up event.
    setTimeout(()=>{if(isRec&&mr)stopAndSendVoice();},60000);
  }catch(err){
    voiceTraceClear();
    isRec=false;vStartAt=0;
    if(CU&&(recChatId||pendingPresenceId))void clearPresenceState('private',recChatId||pendingPresenceId);
    recChatId=null;
    el('sendB').classList.remove('voice-pending','rec','voice-locked');
    void releaseVoiceScreen();
    const denied=err.name==='NotAllowedError'||err.name==='MicPermissionDenied';
    showToast(denied?'🎙️ Microphone bloqué. Ouvrez le cadenas de Chrome, choisissez Autoriser, puis revenez ici.':'🎙️ '+err.message);
  }
}
function collectRecorderChunks(recorder, initialChunks){
  return new Promise(resolve=>{
    const chunks=Array.isArray(initialChunks)?initialChunks.slice():[];
    let settled=false;
    let timeout=null;
    const finish=()=>{
      if(settled)return;
      settled=true;
      if(timeout)clearTimeout(timeout);
      recorder.removeEventListener('dataavailable',onData);
      recorder.removeEventListener('stop',onStop);
      resolve(chunks);
    };
    const onData=e=>{if(e.data&&e.data.size>0)chunks.push(e.data);};
    const onStop=()=>finish();
    recorder.addEventListener('dataavailable',onData);
    recorder.addEventListener('stop',onStop,{once:true});
    // Some mobile WebViews do not deliver the stop event reliably; never leave the UI locked.
    timeout=setTimeout(finish,1800);
    try{
      if(recorder.state==='recording'){
        recorder.stop();
      }else finish();
    }catch(e){finish();}
  });
}
async function stopAndSendVoice(){
  const recorder=mr;
  const chat=curChat;
  if(!recorder||!isRec||vFinalizing)return;
  voiceTrace('stopping');
  vFinalizing=true;vSending=true;
  // Flip the UI out of recording mode before awaiting MediaRecorder events. This makes
  // the second tap deterministic on Android and guarantees REC cannot run forever.
  isRec=false;
  if(chat&&CU)void setPresenceState('private',getCID(CU.uid,chat.uid),'recording',false);
  clearInterval(vInt);vInt=null;stopWave('vWave');
  const elapsed=Date.now()-(vStartAt||Date.now());
  const dur=Math.max(vSec,Math.floor(Math.max(0,elapsed)/1000));
  // Android may deliver pointerup before MediaRecorder has emitted its first
  // dataavailable event. Let the recorder run briefly before stopping it.
  if(elapsed<350)await new Promise(resolve=>setTimeout(resolve,350-elapsed));
  el('sendB').classList.remove('rec','voice-pending','voice-locked');el('sendB').dataset.voiceLocked='0';el('sendB').style.setProperty('--voice-drag-y','0px');el('sendB').style.background='var(--btnB)';
  setMicIcon('sendIcon');
  el('vbar').style.display='none';el('vTimer').textContent='0:00';
  let chunks=[];
  try{chunks=await collectRecorderChunks(recorder,vCh);}catch(e){console.error('Voice finalize error:',e);}
  try{recorder.stream.getTracks().forEach(t=>t.stop());}catch(e){}
  void releaseVoiceScreen();
  recorder.ondataavailable=null;
  recorder.onstop=null;
  vCh=[];vSec=0;mr=null;vStartAt=0;vFinalizing=false;
  if(!chunks.length||!chat){vSending=false;showToast('⚠️ Rien n’a été enregistré.');return;}
  const file=voiceFileFromChunks(chunks);
  const mm=Math.floor(dur/60),ss=dur%60;
  const cid=getCID(CU.uid,chat.uid);
  const t=messageTime();
  const durLabel=mm+':'+(ss<10?'0':'')+ss;
  voiceTrace('uploading');
  await sendMediaDirect({dest:'p',kind:'voice',file,fields:{dur:durLabel},lastLabel:'__voice__',summaryExtra:{lastVoiceDur:durLabel}});
  voiceTraceClear();
  vSending=false;
}
function cancelVoice(){
  voiceTraceClear();
    if(mr&&isRec){try{mr.ondataavailable=null;mr.onstop=null;mr.stop();}catch(e){}try{mr.stream.getTracks().forEach(t=>t.stop());}catch(e){}}
  isRec=false;
  if(CU&&recChatId)void setPresenceState('private',recChatId,'recording',false);
  recChatId=null;
  stopWave('vWave');
  void releaseVoiceScreen();
vCh=[];vSec=0;clearInterval(vInt);
  el('sendB').classList.remove('rec','voice-pending','voice-locked');el('sendB').dataset.voiceLocked='0';el('sendB').style.setProperty('--voice-drag-y','0px');el('sendB').style.background='var(--btnB)';
  setMicIcon('sendIcon');
  el('vbar').style.display='none';el('vTimer').textContent='0:00';
}
// Keep old processVoice/stopVoice/showVoiceReady stubs so smartSend still compiles
function stopVoice(){stopAndSendVoice();}
function processVoice(){}
function showVoiceReady(){}
function cancelVoiceReady(){}
// ── VOICE (Group) ──
function toggleGVoice(){gIsRec?stopAndSendGVoice():startGVoice();}
async function startGVoice(fromGesture=false){
  if(gVFinalizing||gIsRec)return;
  if(!(await groupWriteAllowed()))return;
  if(!navigator.mediaDevices||!window.MediaRecorder){showToast('🎙️ Microphone not supported. Use Chrome.');return;}
  let pendingGroupPresenceId=null;
  try{
    // Publish before awaiting the microphone permission prompt so group members
    // see recording immediately on Android.
    pendingGroupPresenceId=curGrp&&CU?curGrp.id:null;
    recGroupId=pendingGroupPresenceId;
    if(recGroupId)void setPresenceState('group',recGroupId,'recording',true);
    if(!fromGesture)pulseHaptic(55,el('gSendB'));
    const s=await getVoiceStream();
    bindRecorderSafety(s,'group');
    const opts=MediaRecorder.isTypeSupported('audio/webm;codecs=opus')?{mimeType:'audio/webm;codecs=opus'}:{};
    gmr=new MediaRecorder(s,opts);gvCh=[];
    gmr.onerror=e=>{console.error('Group voice recorder error:',e.error||e);resetRecorderUi('group');showToast('🎙️ Erreur du microphone. Réessayez.');};
    gmr.ondataavailable=e=>{if(e.data?.size>0)gvCh.push(e.data);};
    gmr.start(200);gIsRec=true;gvSec=0;gVStartAt=Date.now();
    recGroupId=pendingGroupPresenceId;
    void keepVoiceScreenOn();
    el('gSendB').classList.remove('voice-pending');
    // The direct pre-await pulse above is the reliable start feedback.
    el('gSendB').classList.add('rec');el('gSendB').style.background='#e67e22';
    el('gRecordFloatB')?.classList.remove('is-visible');el('gRecordFloatB')?.style.setProperty('--voice-float-y','0px');
    el('gSendIcon').innerHTML='<path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>';
    el('gvbar').style.display='flex';
    el('gRecIndicator')?.classList.add('recPulse');
    drawBars('gvWave',()=>gIsRec,'#e67e22');
    const refreshGroupVoiceTimer=()=>{gvSec=Math.max(0,Math.floor((Date.now()-gVStartAt)/1000));const mm=Math.floor(gvSec/60),ss=gvSec%60;el('gvTimer').textContent=mm+':'+(ss<10?'0':'')+ss;};
    refreshGroupVoiceTimer();
    gvInt=setInterval(refreshGroupVoiceTimer,250);
    setTimeout(()=>{if(gIsRec&&gmr)stopAndSendGVoice();},60000);
  }catch(err){
    gIsRec=false;gVStartAt=0;
    if(CU&&(recGroupId||pendingGroupPresenceId))void clearPresenceState('group',recGroupId||pendingGroupPresenceId);
    recGroupId=null;
    el('gSendB').classList.remove('voice-pending','rec','voice-locked');
    void releaseVoiceScreen();
    const denied=err.name==='NotAllowedError'||err.name==='MicPermissionDenied';
    showToast(denied?'🎙️ Microphone bloqué. Ouvrez le cadenas de Chrome, choisissez Autoriser, puis revenez ici.':'🎙️ '+err.message);
  }
}
async function stopAndSendGVoice(){
  const recorder=gmr;
  const group=curGrp;
  if(!recorder||!gIsRec||gVFinalizing)return;
  gVFinalizing=true;gVoiceSending=true;
  gIsRec=false;
  if(CU&&recGroupId)void setPresenceState('group',recGroupId,'recording',false);
  recGroupId=null;
  clearInterval(gvInt);gvInt=null;stopWave('gvWave');
  const elapsed=Date.now()-(gVStartAt||Date.now());
  const dur=Math.max(gvSec,Math.floor(Math.max(0,elapsed)/1000));
  if(elapsed<350)await new Promise(resolve=>setTimeout(resolve,350-elapsed));
  el('gSendB').classList.remove('rec','voice-pending','voice-locked');el('gSendB').dataset.voiceLocked='0';el('gSendB').style.setProperty('--voice-drag-y','0px');el('gSendB').style.background='#e67e22';
  setMicIcon('gSendIcon');
  el('gvbar').style.display='none';el('gvTimer').textContent='0:00';
  let chunks=[];
  try{chunks=await collectRecorderChunks(recorder,gvCh);}catch(e){console.error('Group voice finalize error:',e);}
  try{recorder.stream.getTracks().forEach(t=>t.stop());}catch(e){}
  void releaseVoiceScreen();
  recorder.ondataavailable=null;
  recorder.onstop=null;
  gvCh=[];gvSec=0;gmr=null;gVStartAt=0;gVFinalizing=false;
  if(!chunks.length||!group){gVoiceSending=false;showToast('⚠️ Rien n’a été enregistré.');return;}
  const file=voiceFileFromChunks(chunks);
  const mm=Math.floor(dur/60),ss=dur%60;
  const t=messageTime();
  await sendMediaDirect({dest:'g',kind:'voice',file,fields:{dur:mm+':'+(ss<10?'0':'')+ss}});
  gVoiceSending=false;
}
function cancelGVoice(){
    if(gmr&&gIsRec){try{gmr.ondataavailable=null;gmr.onstop=null;gmr.stop();}catch(e){}try{gmr.stream.getTracks().forEach(t=>t.stop());}catch(e){}}
  gIsRec=false;
  if(curGrp&&CU)void setPresenceState('group',curGrp.id,'recording',false);
  stopWave('gvWave');
  void releaseVoiceScreen();
gvCh=[];gvSec=0;clearInterval(gvInt);
  el('gSendB').classList.remove('rec','voice-pending','voice-locked');el('gSendB').dataset.voiceLocked='0';el('gSendB').style.setProperty('--voice-drag-y','0px');el('gSendB').style.background='#e67e22';
  setMicIcon('gSendIcon');
  el('gvbar').style.display='none';el('gvTimer').textContent='0:00';
  el('gRecIndicator')?.classList.remove('recPulse');
}
// ── WHATSAPP-STYLE HOLD / SWIPE-UP TO RECORD ──
// Hold the mic to start, swipe up to lock, release without stopping, then tap to send.
function setupVoiceSwipe(btnId,startFn,stopFn,cancelFn){
  const btn=el(btnId);if(!btn||btn.dataset.voiceGestureBound==='hold-swipe')return;
  btn.dataset.voiceGestureBound='hold-swipe';
  btn.style.touchAction='none';
  const isStatus=btnId==='stVReplyBtn';
  const inputId=isStatus?'stVReplyInput':(btnId==='gSendB'?'gIn':'mIn');
  const barId=isStatus?'stVReplyBar':(btnId==='gSendB'?'gvbar':'vbar');
  const floatId=isStatus?'stVReplyFloat':(btnId==='gSendB'?'gRecordFloatB':'recordFloatB');
  const float=el(floatId);
  const state={pointerId:null,active:false,pending:false,released:false,locked:false,cancelled:false,suppressClick:false,startY:0};
  const setDragY=y=>{if(float){float.style.setProperty('--voice-float-y',`${Math.round(y)}px`);float.classList.toggle('is-visible',y< -4);}};
  const hint=()=>el(barId)?.querySelector('[data-voice-hint],[data-status-voice-hint]');
  const reset=()=>{
    state.pointerId=null;state.active=false;state.pending=false;state.released=false;state.locked=false;state.cancelled=false;
    btn.dataset.voiceLocked='0';btn.classList.remove('voice-locked','voice-pending');setDragY(0);
    const h=hint();if(h)h.textContent='Maintenez · glissez ↑ pour verrouiller · touchez le micro pour envoyer';
  };
  // Do not use pointer capture on Android Chrome/WebView: it can dispatch a
  // late cancel event that closes the PWA while MediaRecorder is active.
  const release=()=>{state.pointerId=null;};
  btn.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    if(v(inputId).trim())return;
    e.preventDefault();state.suppressClick=true;state.startY=e.clientY;state.pointerId=e.pointerId;state.active=true;state.released=false;state.cancelled=false;
    if(document.activeElement?.id===inputId)document.activeElement.blur();
    if(btn.classList.contains('rec')||btn.dataset.voiceLocked==='1'){
      Promise.resolve(stopFn()).finally(reset);return;
    }
    btn.classList.add('voice-pending');state.pending=true;
    Promise.resolve(startFn(true)).then(()=>{
      state.pending=false;
      if(!btn.classList.contains('rec')){reset();return;}
      if(state.released&&!state.locked&&!state.cancelled)Promise.resolve(stopFn()).finally(reset);
    }).catch(()=>{state.pending=false;reset();});
  },{passive:false});
  btn.addEventListener('pointermove',e=>{
    if(!state.active||state.pointerId!==e.pointerId)return;
    e.preventDefault();
    const up=state.startY-e.clientY;
    if(!state.locked)setDragY(up>25?Math.max(-180,-up*1.35):0);
    if(!state.locked&&up>70){
      state.locked=true;state.active=false;btn.dataset.voiceLocked='1';btn.classList.remove('voice-pending');btn.classList.add('voice-locked');
      const h=hint();if(h)h.textContent='🔒 locked · tap mic to send';release();
    }
  },{passive:false});
  btn.addEventListener('pointerup',e=>{
    if(!state.active||state.pointerId!==e.pointerId)return;
    e.preventDefault();state.active=false;state.released=true;release();
    if(state.locked||state.cancelled)return;
    if(state.pending)return;
    if(btn.classList.contains('rec'))Promise.resolve(stopFn()).finally(reset);else reset();
  },{passive:false});
  btn.addEventListener('pointercancel',e=>{
    if(!state.active||state.pointerId!==e.pointerId)return;
    e.preventDefault();state.active=false;state.cancelled=true;release();cancelFn();reset();
  },{passive:false});
  btn.addEventListener('click',e=>{
    if(state.suppressClick){e.preventDefault();e.stopPropagation();state.suppressClick=false;}
  },true);
}
// Stubs for smartGSend compatibility
function stopGVoice(){stopAndSendGVoice();}
function processGVoice(){}
function showGVoiceReady(){}
function cancelGVoiceReady(){}
const VOICE_PLAY_ICON='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" style="display:block;fill:currentColor;"><path d="M8 5v14l11-7z"/></svg>';
const VOICE_PAUSE_ICON='<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" style="display:block;fill:currentColor;"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>';
function setVoiceButtonIcon(btn,playing){if(btn)btn.innerHTML=playing?VOICE_PAUSE_ICON:VOICE_PLAY_ICON;}
function voiceBarsFor(id){
  let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))|0;
  const out=[];
  for(let i=0;i<34;i++){
    h=(Math.imul(h,1103515245)+12345)|0;
    const r=((h>>>16)&0x7fff)/0x7fff,env=0.4+0.6*Math.abs(Math.sin(i*0.5+(h&7)));
    out.push(Math.max(14,Math.min(100,Math.round(16+r*52*env+34*env))));
  }
  return out;
}
// Paints playback progress on the waveform bars and moves the seek dot (old-style bubbles keep their fill bar).
function setVoicePct(id,pct){
  pct=Math.max(0,Math.min(100,Number(pct)||0));
  const f=el('vfill_'+id);if(f)f.style.width=pct+'%';
  const w=el('vwave_'+id);
  if(w){
    const bars=w.children,n=bars.length,k=Math.round(n*pct/100);
    for(let i=0;i<n;i++)bars[i].classList.toggle('on',i<k);
    const dot=el('vdot_'+id);if(dot)dot.style.left='calc(5px + (100% - 10px) * '+(pct/100)+')';
  }
}
function restoreVoiceUI(){
  const p=voicePlayer,id=voicePlayerId;if(!p||id==null)return;
  setVoiceButtonIcon(document.querySelector(`#vp_${id} .vpbtn`),!p.paused&&!p.ended);
  if(Number.isFinite(p.duration)&&p.duration>0)setVoicePct(id,p.currentTime/p.duration*100);
}
function resetVoicePlayer(){
  const player=voicePlayer,oldId=voicePlayerId;
  voicePlayerToken++;
  voicePlayer=null;voicePlayerId=null;
  if(player){
    try{player.pause();}catch(e){}
    player.onloadedmetadata=null;player.ontimeupdate=null;player.onended=null;player.onerror=null;player.onplay=null;player.onpause=null;
    try{player.removeAttribute('src');player.load();}catch(e){}
  }
  if(oldId){
    setVoiceButtonIcon(document.querySelector(`#vp_${oldId} .vpbtn`),false);
    setVoicePct(oldId,0);
  }
}
function stopOtherVoicePlayers(exceptId){if(voicePlayer&&String(voicePlayerId)!==String(exceptId))resetVoicePlayer();}
function toggleVP(id,src){
  const bubble=el('vp_'+id),btn=bubble?.querySelector('.vpbtn'),resolvedSrc=src||btn?.dataset?.voiceSrc||bubble?.dataset?.voiceSrc||'';
  if(!resolvedSrc){showToast('⚠️ Cet audio est indisponible.');return;}
  try{
    if(voicePlayer&&String(voicePlayerId)===String(id)){
      if(!voicePlayer.paused){voicePlayer.pause();setVoiceButtonIcon(btn,false);return;}
      if(voicePlayer.ended)voicePlayer.currentTime=0;
    }else{
      stopOtherVoicePlayers(id);
      const a=new Audio();a.preload='metadata';a.playsInline=true;a.src=resolvedSrc;
      voicePlayer=a;voicePlayerId=String(id);
      const token=voicePlayerToken;
      const fmt=t=>{if(!Number.isFinite(t)||t<0)return'0:00';return Math.floor(t/60)+':'+(('0'+Math.floor(t%60)).slice(-2));};
      const durEl=()=>el('vdur_'+id),fillEl=()=>el('vfill_'+id),currentButton=()=>document.querySelector(`#vp_${id} .vpbtn`);
      a.onloadedmetadata=()=>{if(token!==voicePlayerToken)return;const d=durEl();if(d&&Number.isFinite(a.duration))d.textContent=fmt(a.duration);};
      a.ontimeupdate=()=>{if(token!==voicePlayerToken)return;if(Number.isFinite(a.duration)&&a.duration>0)setVoicePct(id,a.currentTime/a.duration*100);const d=durEl();if(d&&Number.isFinite(a.duration))d.textContent=fmt(Math.max(0,a.duration-a.currentTime));};
      a.onended=()=>{if(token!==voicePlayerToken)return;a.currentTime=0;setVoicePct(id,0);{const dd=durEl();if(dd&&Number.isFinite(a.duration))dd.textContent=fmt(a.duration);}setVoiceButtonIcon(currentButton(),false);};
      a.onpause=()=>{if(token===voicePlayerToken&&!a.ended)setVoiceButtonIcon(currentButton(),false);};
      a.onerror=()=>{if(token!==voicePlayerToken)return;resetVoicePlayer();showToast('⚠️ Impossible de lire cet audio. Le fichier est indisponible ou le réseau a été interrompu.');};
      a.onplay=()=>{if(token!==voicePlayerToken)return;setVoiceButtonIcon(currentButton(),true);if(!curChat)return;const bw=document.querySelector(`.bw[data-id="${id}"]`);if(bw&&!bw.classList.contains('s'))markVoicePlayed(id,null);};
    }
    const player=voicePlayer,playPromise=player?.play();
    setVoiceButtonIcon(btn,true);
    if(playPromise&&typeof playPromise.catch==='function')playPromise.catch(()=>{if(player===voicePlayer){resetVoicePlayer();showToast('⚠️ Lecture impossible. Appuyez de nouveau sur lecture.');}});
  }catch(e){resetVoicePlayer();showToast('⚠️ Lecture audio interrompue.');}
}
function seekVP(e, id) {
e.preventDefault();
e.stopPropagation();
const bar = el('vbar_' + id);
const player = voicePlayer;
if (!bar || !player || String(voicePlayerId) !== String(id) || !Number.isFinite(player.duration) || player.duration <= 0) return;
const clientX = e.touches ? e.touches[0].clientX : e.clientX;
const rect = bar.getBoundingClientRect();
const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
try {
player.currentTime = ratio * player.duration;
setVoicePct(id, ratio * 100);
} catch (err) {}
}
// ── WAVEFORM BARS ANIMATION (equalizer style like the waveform image) ──
function stopWave(canvasId){
  const timer=waveTimers[canvasId];
  if(timer){clearTimeout(timer);delete waveTimers[canvasId];}
}
function drawBars(canvasId,isRecFn,color='#1976d2'){
  const cv=el(canvasId);if(!cv)return;
  stopWave(canvasId);
  const ctx=cv.getContext('2d');
  const W=cv.width,H=cv.height;
  const barCount=28,barW=Math.floor(W/barCount)-1,gap=1;
  // Keep the recorder preview intentionally light on Android: 12.5 paints/second.
  let heights=Array.from({length:barCount},()=>Math.random()*0.5+0.1);
  let targets=heights.slice();
  const tick=()=>{
    if(!isRecFn()){
      delete waveTimers[canvasId];
      ctx.clearRect(0,0,W,H);
      return;
    }
    targets=targets.map((_,i)=>{
      const base=0.15+Math.abs(Math.sin(Date.now()*0.003+i*0.7))*0.6;
      const noise=(Math.random()-0.5)*0.25;
      return Math.min(1,Math.max(0.08,base+noise));
    });
    heights=heights.map((h,i)=>h+(targets[i]-h)*0.25);
    ctx.clearRect(0,0,W,H);
    heights.forEach((h,i)=>{
      const bh=Math.max(4,Math.floor(h*H));
      const x=i*(barW+gap);
      const y=(H-bh)/2;
      ctx.fillStyle=color;
      const r=Math.min(barW/2,3);
      ctx.beginPath();
      ctx.roundRect?ctx.roundRect(x,y,barW,bh,r):ctx.rect(x,y,barW,bh);
      ctx.fill();
    });
    waveTimers[canvasId]=setTimeout(tick,80);
  };
  tick();
}
// Keep old drawWave as alias
function drawWave(canvasId,isRecFn){drawBars(canvasId,isRecFn);}

// ── INBOX ──
let inboxUnsub=null;
let inboxChatsUnsub=null;
let _cachedInboxDocs=null; // last fetched chat docs

function inboxUnreadForChat(cid,chatData,viewerUid,userUnreadMap={},userReadAtMap={},overrides={}){
  if(overrides[cid]===0)return 0;
  const data=chatData||{};
  // A sender's own message is never unread for the sender.
  if(data.lastSenderUid===viewerUid)return 0;
  const sharedUnread=data.unread||{};
  // The shared counter is incremented by the sender in the same batch as the
  // message and reset by the receiver when reading. It is the source of truth,
  // so the badge no longer depends on comparing clocks of two different devices.
  if(Object.prototype.hasOwnProperty.call(sharedUnread,viewerUid))return Number(sharedUnread[viewerUid]||0);
  // Legacy chats without a shared counter: fall back to the old comparison.
  const lastMessageAt=Number(data.lastMessageAt||0)||messageMillis(data.lastTs)||0;
  const readAt=Math.max(Number(userReadAtMap[cid]||0),Number((data.readAt||{})[viewerUid]||0));
  if(readAt>0&&lastMessageAt>0&&readAt>=lastMessageAt)return 0;
  return Number(userUnreadMap[cid]||0);
}

function setupInbox(){
  if(inboxUnsub)inboxUnsub();
  if(inboxChatsUnsub){inboxChatsUnsub();inboxChatsUnsub=null;}
  _cachedInboxDocs=null;
  let _watchingIds=[];
  // Cache user-doc unread map in memory — updated by the user-doc listener in real time
  window._inboxUnreadMap={};
  window._inboxUserUnreadMap={};

  const startChatListener=()=>{
    if(!CU?.uid)return;
    if(inboxChatsUnsub){inboxChatsUnsub();inboxChatsUnsub=null;}
    // Presence is stored on each chat document. Query by participants directly
    // so the Messages list cannot miss a conversation due to a stale chatIds index.
    const viewerUid=CU.uid;
    inboxChatsUnsub=db.collection('chats').where('participants','array-contains',viewerUid).onSnapshot(sn=>{
      if(!CU?.uid||CU.uid!==viewerUid)return;
      _cachedInboxDocs=sn.docs.slice();
      try{markDeliveredFromSnapshot(sn.docs,viewerUid);}catch(e){}
      if(curChat?.uid){
        const openCid=getCID(viewerUid,curChat.uid);
        window._inboxUnreadMap[openCid]=0;
      }
      // There may be legacy chat documents for the same pair of users. Only
      // the deterministic CID is allowed to contribute to the unread badge.
      const canonicalDocs={};
      sn.docs.forEach(d=>{
        const other=(d.data()?.participants||[]).find(id=>id!==viewerUid);
        if(other){const canonical=getCID(viewerUid,other);if(d.id===canonical)canonicalDocs[canonical]=d;}
      });
      const cleanUnread={};
      Object.keys(canonicalDocs).forEach(cid=>{
        cleanUnread[cid]=inboxUnreadForChat(
          cid,canonicalDocs[cid].data(),viewerUid,
          window._inboxUserUnreadMap||{},window._inboxReadAt||{},window._unreadOverride||{}
        );
      });
      window._inboxUnreadMap=cleanUnread;
      // Repair counters created by the previous two-counter implementation:
      // a chat whose latest message was sent by this user must never be unread
      // for this same user.
      const staleOwnUnread={};
      const ownMap=window._inboxUnreadMap||{};
      Object.values(canonicalDocs).forEach(d=>{
        const data=d.data()||{};
        const readAt=(window._inboxReadAt||{})[d.id]||0;
        if(data.lastSenderUid===viewerUid){
          if(Number(ownMap[d.id]||0)>0)staleOwnUnread[d.id]=0;
          // Always remove it from the in-memory badge, even when the stored
          // value arrives after the message was sent or after a refresh.
          if(window._inboxUnreadMap)window._inboxUnreadMap[d.id]=0;
        }
      });
      if(Object.keys(staleOwnUnread).length){
        Object.keys(staleOwnUnread).forEach(k=>{if(window._inboxUnreadMap)window._inboxUnreadMap[k]=0;});
        db.collection('users').doc(viewerUid).set({unread:staleOwnUnread},{merge:true}).catch(()=>{});
      }
      const repairedTotal=Object.values(window._inboxUnreadMap||{}).reduce((a,b)=>a+Number(b||0),0);
      updateMsgNavBadge(repairedTotal);
      renderInbox(el('inboxQ')?.value||'',{docs:_cachedInboxDocs});
    },e=>console.log('inboxChats:',e));
  };

  let lastUnreadTotal=0;
  if(!CU?.uid)return;
  const viewerUid=CU.uid;
  inboxUnsub=db.collection('users').doc(viewerUid).onSnapshot(snap=>{
    if(!CU?.uid||CU.uid!==viewerUid)return;
    const data=snap.data()||{};
    const chatIds=data.chatIds||[];
    // Keep unread map in memory so renderInbox never needs to fetch it
    const rawUnread=data.unread||{};
    window._inboxUserUnreadMap={...rawUnread};
    window._inboxUnreadMap={...rawUnread};
    window._inboxReadAt={...(data.readAt||{})};
    // A read action wins over a delayed/stale Firestore snapshot. Release the
    // override only after Firestore itself reports zero for that chat.
    const readOverrides=window._unreadOverride||{};
    Object.keys(readOverrides).forEach(cid=>{
      if(Number(rawUnread[cid]||0)===0)delete readOverrides[cid];
      else window._inboxUnreadMap[cid]=0;
    });
    // The user snapshot can arrive before the chat query after a refresh.
    // Repair sender-owned counters here too, instead of waiting for a second
    // snapshot that may never arrive in the same order.
    const ownUnreadRepair={};
    (_cachedInboxDocs||[]).forEach(d=>{
      const chatData=d.data()||{};
      const readAt=window._inboxReadAt?.[d.id]||0;
      if(chatData.lastSenderUid===viewerUid&&Number(rawUnread[d.id]||0)>0&&readAt>=Number(chatData.lastMessageAt||0)){
        window._inboxUnreadMap[d.id]=0;
        ownUnreadRepair[d.id]=0;
      }
    });
    if(Object.keys(ownUnreadRepair).length)db.collection('users').doc(viewerUid).set({unread:ownUnreadRepair},{merge:true}).catch(()=>{});
    // Never show an unread badge for the conversation currently open. This
    // protects the UI from delayed snapshots while a new message is sent.
    if(curChat?.uid){
      const openCid=getCID(viewerUid,curChat.uid);
      window._inboxUnreadMap[openCid]=0;
      if(window._unreadOverride)window._unreadOverride[openCid]=0;
      updateMsgNavBadge();
    }
    if(_cachedInboxDocs){
      const canonicalUnread={};
      const senderOwnedRepair={};
      _cachedInboxDocs.forEach(d=>{
        const chatData=d.data()||{};
        const other=(chatData.participants||[]).find(id=>id!==viewerUid);
        const canonical=other&&getCID(viewerUid,other);
        if(canonical&&d.id===canonical){
          // The user snapshot can arrive after the chat snapshot and contain
          // a stale counter written by an older release. The latest sender is
          // authoritative: a sender's own message is never unread for them.
          // A persisted readAt at or after the latest message also wins over
          // any stale unread counter left by an older release.
          const readAt=Number((window._inboxReadAt||{})[canonical]||0);
          const lastMessageAt=Number(chatData.lastMessageAt||0);
          canonicalUnread[canonical]=inboxUnreadForChat(
            canonical,chatData,viewerUid,rawUnread,window._inboxReadAt||{},window._unreadOverride||{}
          );
          if(canonicalUnread[canonical]===0&&Number(rawUnread[canonical]||0)>0&&
             (chatData.lastSenderUid===viewerUid||(readAt>0&&lastMessageAt>0&&readAt>=lastMessageAt))){
            senderOwnedRepair[canonical]=0;
          }
        }
      });
      window._inboxUnreadMap=canonicalUnread;
      if(Object.keys(senderOwnedRepair).length){
        db.collection('users').doc(viewerUid).set({unread:senderOwnedRepair},{merge:true}).catch(()=>{});
      }
    }
    // Nav badge
    // Do not render a badge until the chat query has identified message owners.
    // This prevents the user snapshot's stale counters from flashing on both
    // accounts during startup.
    let t=_cachedInboxDocs?Object.values(window._inboxUnreadMap).reduce((a,b)=>a+Number(b||0),0):0;
    updateMsgNavBadge(t);
    if(t>lastUnreadTotal&&!curChat){
      showToast('💬 '+t+' unread message'+(t>1?'s':''));
      try{if(navigator.vibrate)navigator.vibrate([120,60,120]);}catch(e){}
      try{document.title='('+t+') StudyLink';setTimeout(()=>{if(!curChat)document.title='StudyLink';},5000);}catch(e){}
    }
    lastUnreadTotal=t;
    // The user document is only an unread/badge source. Presence and conversation
    // discovery must remain active even when chatIds is stale or absent.
    if(_cachedInboxDocs)renderInbox(el('inboxQ')?.value||'',{docs:_cachedInboxDocs});
    if(!inboxChatsUnsub)startChatListener();
  },e=>{
    // onSnapshot retries automatically once the connection returns — a transient
    // "unavailable"/offline blip shouldn't alarm the user with a raw error toast.
    if(e.code==='permission-denied')showToast('❌ Inbox error: '+e.message);
    else console.warn('Inbox listener (will retry automatically):',e.code||e.message);
  });
}

// ── MESSAGES: GROUPS TAB + UNREAD BADGES ──
// Groups are listed separately from private chats. Unread counts per group come from the
// group's own messages compared with a per-user "read until" pointer stored in users/{me}.groupReadAt.
// The pointer holds the SERVER time of the newest message read, so no device clock is involved.
let msgsSubTab='private';
let myGroupDocs={},groupInboxState={},groupInboxUnsubs={},groupReadAtMap={};
let myGroupsUnsub=null,groupReadUnsub=null,groupReadReady=false;
const GROUP_INBOX_LIMIT=25;
function groupUnreadTotal(){return Object.values(groupInboxState).reduce((a,g)=>a+(Number(g.unread)||0),0);}
function groupViewActive(){
  if(document.visibilityState!=='visible')return false;
  const touch=window.matchMedia&&window.matchMedia('(pointer:coarse)').matches;
  return touch||typeof document.hasFocus!=='function'||document.hasFocus();
}
// One number for the Msgs icon: private + groups.
function updateMsgNavBadge(privTotal){
  const priv=(typeof privTotal==='number')?privTotal:(_cachedInboxDocs?Object.values(window._inboxUnreadMap||{}).reduce((a,b)=>a+Number(b||0),0):0);
  const total=priv+groupUnreadTotal();
  const nb=el('msgB2');
  if(nb){nb.textContent=total>9?'9+':String(total);nb.style.display=total>0?'inline-flex':'none';}
}
function paintGroupBadges(){
  const g=groupUnreadTotal();
  const tb=el('grpTabB');
  if(tb){tb.textContent=g>9?'9+':String(g);tb.style.display=g>0?'inline-flex':'none';}
  updateMsgNavBadge();
}
function stopGroupInbox(){
  Object.values(groupInboxUnsubs).forEach(u=>{try{u();}catch(e){}});
  groupInboxUnsubs={};groupInboxState={};myGroupDocs={};groupReadAtMap={};groupReadReady=false;
  if(myGroupsUnsub){myGroupsUnsub();myGroupsUnsub=null;}
  if(groupReadUnsub){groupReadUnsub();groupReadUnsub=null;}
  paintGroupBadges();
}
function listenMyGroups(){
  if(!CU?.uid)return;
  stopGroupInbox();
  const uid=CU.uid;
  groupReadUnsub=db.collection('users').doc(uid).onSnapshot(sn=>{
    const raw=(sn.data()||{}).groupReadAt||{};
    Object.keys(raw).forEach(gid=>{const ms=messageMillis(raw[gid]);if(ms)groupReadAtMap[gid]=Math.max(groupReadAtMap[gid]||0,ms);});
    if(!sn.metadata.fromCache)groupReadReady=true;
    Object.keys(groupInboxState).forEach(recomputeGroupUnread);
    refreshGroupsInboxUi();
  },e=>console.warn('group read state:',e?.code||e?.message||e));
  myGroupsUnsub=db.collection('groups').where('members','array-contains',uid).onSnapshot(sn=>{
    const seen=new Set();
    sn.docs.forEach(d=>{
      seen.add(d.id);myGroupDocs[d.id]={id:d.id,...d.data()};
      if(!groupInboxUnsubs[d.id])startGroupInboxListener(d.id);
    });
    Object.keys(groupInboxUnsubs).forEach(gid=>{
      if(seen.has(gid))return;
      try{groupInboxUnsubs[gid]();}catch(e){}
      delete groupInboxUnsubs[gid];delete groupInboxState[gid];delete myGroupDocs[gid];
    });
    refreshGroupsInboxUi();
  },e=>console.warn('my groups:',e?.code||e?.message||e));
}
function startGroupInboxListener(gid){
  groupInboxState[gid]=groupInboxState[gid]||{docs:[],unread:0,capped:false,lastMs:0,loaded:false};
  groupInboxUnsubs[gid]=db.collection('groups').doc(gid).collection('messages')
    .orderBy('createdAt','desc').limit(GROUP_INBOX_LIMIT).onSnapshot(sn=>{
      const st=groupInboxState[gid];if(!st)return;
      st.docs=sn.docs.map(d=>{
        const m=d.data({serverTimestamps:'estimate'});
        return {s:m.senderUid||'',name:m.senderName||'',type:m.type||'text',text:m.text||'',ms:messageMillis(m.createdAt)||0};
      });
      st.loaded=!sn.metadata.fromCache;
      recomputeGroupUnread(gid);
      refreshGroupsInboxUi();
    },e=>console.warn('group inbox '+gid+':',e?.code||e?.message||e));
}
function recomputeGroupUnread(gid){
  const st=groupInboxState[gid];if(!st||!groupReadReady)return;
  const docs=st.docs||[];
  st.lastMs=docs[0]?.ms||0;
  if(groupReadAtMap[gid]===undefined){
    // First time this account sees the group: what is already there counts as read.
    if(!st.loaded)return;
    groupReadAtMap[gid]=st.lastMs||1;
    db.collection('users').doc(CU.uid).set({groupReadAt:{[gid]:firebase.firestore.Timestamp.fromMillis(groupReadAtMap[gid])}},{merge:true}).catch(()=>{});
  }
  const readAt=groupReadAtMap[gid];
  st.unread=docs.filter(x=>x.s!==CU.uid&&x.ms>readAt).length;
  st.capped=docs.length>=GROUP_INBOX_LIMIT&&docs[docs.length-1].s!==CU.uid&&docs[docs.length-1].ms>readAt;
  // A group that is on screen and really being looked at is read immediately.
  if(st.unread>0&&curGrp?.id===gid&&groupViewActive()){markGroupRead(gid);return;}
}
function markGroupRead(gid){
  if(!CU?.uid||!gid)return;
  const st=groupInboxState[gid];
  const ms=st?.lastMs||1;
  if(groupReadAtMap[gid]!==undefined&&groupReadAtMap[gid]>=ms){
    if(st){st.unread=0;st.capped=false;}
    refreshGroupsInboxUi();return;
  }
  groupReadAtMap[gid]=ms;
  db.collection('users').doc(CU.uid).set({groupReadAt:{[gid]:firebase.firestore.Timestamp.fromMillis(ms)}},{merge:true}).catch(()=>{});
  if(st){st.unread=0;st.capped=false;}
  refreshGroupsInboxUi();
}
function groupPreviewText(st){
  const m=st?.docs?.[0];if(!m)return appLang==='fr'?'Aucun message':'No messages yet';
  const fr=appLang==='fr';
  const labels={image:fr?'Photo':'Photo',video:fr?'Vidéo':'Video',audio:'Audio',voice:fr?'Message vocal':'Voice message',doc:fr?'Fichier':'File',sticker:fr?'Autocollant':'Sticker'};
  const body=m.type==='text'?m.text:(labels[m.type]||m.text||'');
  const who=m.s===CU?.uid?(fr?'Vous':'You'):String(m.name||'').split(' ')[0];
  return (who?who+': ':'')+body;
}
function refreshGroupsInboxUi(){
  paintGroupBadges();
  if(msgsSubTab==='groups')renderGroupsInbox();
}
function renderGroupsInbox(q){
  const f=el('groupInboxL');if(!f)return;
  const query=String(q??el('inboxQ')?.value??'').trim().toLowerCase();
  let items=Object.values(myGroupDocs).map(g=>({g,st:groupInboxState[g.id]||{}}));
  if(query)items=items.filter(x=>String(x.g.name||'').toLowerCase().includes(query));
  items.sort((a,b)=>(b.st.lastMs||0)-(a.st.lastMs||0)||String(a.g.name||'').localeCompare(String(b.g.name||'')));
  if(!items.length){f.innerHTML=`<p style="text-align:center;color:#888;padding:20px;">${t('msgs_no_groups')}</p>`;return;}
  f.innerHTML=items.map(({g,st})=>{
    const unread=Number(st.unread)||0;
    const av=g.photo?`<img src="${esc(g.photo)}" style="width:100%;height:100%;object-fit:cover;">`:ic('house','1.1em');
    const badge=unread>0?`${st.capped?GROUP_INBOX_LIMIT+'+':(unread>9?'9+':unread)}`:'';
    return `<div style="display:flex;align-items:center;gap:10px;padding:12px;border-bottom:1px solid var(--brd);cursor:pointer;${unread>0?'background:rgba(10,60,109,.04);':''}" onclick="openGroup('${g.id}','${e2(g.name||'Group')}')">
      <div style="flex-shrink:0;width:50px;height:50px;border-radius:50%;overflow:hidden;background:#e67e22;display:flex;align-items:center;justify-content:center;font-size:22px;color:#fff;border:2px solid var(--btnB);">${av}</div>
      <div style="flex:1;min-width:0;">
        <b style="font-size:13px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${unread>0?'color:var(--btnB);':''}">${esc(g.name||'Group')}</b>
        <p style="font-size:11px;color:${unread>0?'var(--txt)':'var(--sub)'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px;${unread>0?'font-weight:bold;':''}">${esc(groupPreviewText(st))}</p>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;">
        ${unread>0
          ?`<div style="background:var(--btnB);color:#fff;border-radius:10px;min-width:20px;height:20px;font-size:11px;display:inline-flex;align-items:center;justify-content:center;font-weight:bold;padding:0 5px;">${badge}</div>`
          :`<span style="font-size:10px;color:var(--sub);">${st.lastMs?displayMessageTime(st.lastMs):''}</span>`}
      </div>
    </div>`;
  }).join('');
}
function switchMsgsTab(which){
  msgsSubTab=which==='groups'?'groups':'private';
  el('mtPrivate')?.classList.toggle('on',msgsSubTab==='private');
  el('mtGroups')?.classList.toggle('on',msgsSubTab==='groups');
  if(el('inboxL'))el('inboxL').style.display=msgsSubTab==='private'?'':'none';
  if(el('groupInboxL'))el('groupInboxL').style.display=msgsSubTab==='groups'?'':'none';
  if(msgsSubTab==='groups')renderGroupsInbox();
  else renderInbox(el('inboxQ')?.value||'',_cachedInboxDocs?{docs:_cachedInboxDocs}:null);
}
function onMsgsSearch(v){
  if(msgsSubTab==='groups')renderGroupsInbox(v);
  else renderInbox(v);
}
// Coming back to a visible window while a group is open marks it read.
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&curGrp?.id)markGroupRead(curGrp.id);});
window.addEventListener('focus',()=>{if(curGrp?.id)markGroupRead(curGrp.id);});

function renderInbox(q="",sn=null){
  if(!CU?.uid)return;
  const viewerUid=CU.uid;
  const chatActivityMillis=data=>Number(data?.lastMessageAt||0)||messageMillis(data?.lastTs)||0;
  const _execRender=async(snapshot)=>{
    if(!CU?.uid||CU.uid!==viewerUid)return;
    const f=el('inboxL');
    const seenUid={};
    const docList=Array.isArray(snapshot)?snapshot:(snapshot.docs||[]);
    docList.forEach(d=>{
      const ouid=(d.data().participants||[]).find(id=>id!==CU.uid);
      if(!ouid)return;
      const canonical=getCID(CU.uid,ouid);
      // Always prefer the canonical chat doc; among non-canonical, keep the one with most recent activity
      const existing=seenUid[ouid];
      if(!existing){seenUid[ouid]=d;}
      else if(d.id===canonical){seenUid[ouid]=d;}  // canonical always wins
      else if(existing.id!==canonical){
        // neither is canonical — keep the one with more recent lastTs
        const ta=chatActivityMillis(d.data());
        const tb=chatActivityMillis(existing.data());
        if(ta>tb)seenUid[ouid]=d;
      }
    });
    let entries=Object.values(seenUid);
    entries.sort((a,b)=>{
      const ta=chatActivityMillis(a.data());
      const tb=chatActivityMillis(b.data());
      return tb-ta;
    });
    if(q)entries=entries.filter(d=>{
      const ouid=(d.data().participants||[]).find(id=>id!==CU.uid);
      const o=allUsers.find(u=>u.uid===ouid);
      return(o?.name||'').toLowerCase().includes(q.toLowerCase());
    });
    if(!entries.length){f.innerHTML="<p style='text-align:center;color:#888;padding:20px;'>No conversations yet.</p>";return;}
    // Fetch only users genuinely missing from cache
    const missingUids=entries.map(d=>(d.data().participants||[]).find(id=>id!==CU.uid)).filter(uid=>uid&&!allUsers.find(u=>u.uid===uid));
    if(missingUids.length){
      const fetched=await Promise.all(missingUids.map(uid=>db.collection('users').doc(uid).get().catch(()=>null)));
      if(!CU?.uid||CU.uid!==viewerUid)return;
      fetched.forEach(snap=>{if(snap&&snap.exists){const d=snap.data();if(d&&!allUsers.find(u=>u.uid===d.uid))allUsers.push(d);}});
    }
    f.innerHTML='';
    // Use in-memory unread map — NO extra Firestore fetch needed
    const _userUnreadMap=window._inboxUserUnreadMap||window._inboxUnreadMap||{};
    const _overrides=window._unreadOverride||{};
    entries.forEach(d=>{
      const data=d.data(),ouid=(data.participants||[]).find(id=>id!==CU.uid);
      const sum={...data,...(((data.lastFor||{})[CU.uid])||{})};
      const o=allUsers.find(u=>u.uid===ouid)||{name:'User',status:'Offline',photo:'',country:'',uni:''};
      const cid=d.id;
      const st=getStatusInfo(o.status,o.lastSeen);
      // Use the chat's atomic unread value when available; the profile counter
      // is only a fallback for legacy conversations. A read timestamp or an
      // open-chat override prevents delayed snapshots from restoring the badge.
      const unread=inboxUnreadForChat(
        cid,data,CU.uid,_userUnreadMap,window._inboxReadAt||{},_overrides
      );
      // Presence takes priority over the last message, like WhatsApp. It is
      // rendered in the list and the open conversation from the same Firestore
      // chat document, so both surfaces update through the inbox snapshot.
      const _presenceText=privatePresenceText('',data,ouid).trim();
      // Render lastMsg with SVG icon for media types
      const _rawMsg=sum.lastMsg||'';
      const _tkState=(_rawMsg&&sum.lastSenderUid===CU.uid)?inboxTickState({...sum,readUpTo:data.readUpTo,deliveredAt:data.deliveredAt},ouid):'';
      let _msgHtml;
      if(_rawMsg==='__photo__')_msgHtml=`<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style="vertical-align:middle;margin-right:3px;flex-shrink:0;"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>Photo`;
      else if(_rawMsg==='__video__')_msgHtml=`<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style="vertical-align:middle;margin-right:3px;flex-shrink:0;"><path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/></svg>Video`;
      else if(_rawMsg==='__audio__')_msgHtml=`<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style="vertical-align:middle;margin-right:3px;flex-shrink:0;"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>Audio`;
      else if(_rawMsg==='__voice__'){
        // Show duration from chat data if stored
        const _vDur=sum.lastVoiceDur||'';
        const _vSeen=(data.unread||{})[CU.uid]===0||unread===0;
        const _vTick=_vSeen?'<span style="color:#4fc3f7;font-size:11px;margin-left:2px;font-weight:bold;">✓✓</span>':'<span style="font-size:11px;opacity:.6;margin-left:2px;">✓</span>';
        _msgHtml=`<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style="vertical-align:middle;margin-right:3px;flex-shrink:0;${_tkState==='read'?'color:var(--tick-blue);':''}"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1 1.93c-3.94-.49-7-3.85-7-7.93H2c0 4.97 3.52 9.1 8 9.8V22h4v-4.27c4.48-.7 8-4.83 8-9.8h-2c0 4.08-3.06 7.44-7 7.93V15h-2v.93z"/></svg>Voice message${_vDur?' ('+_vDur+')':''}`;
      }
      else if(_rawMsg==='__gdrive__')_msgHtml=`<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style="vertical-align:middle;margin-right:3px;flex-shrink:0;"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/></svg>File`;
      else if(_rawMsg.startsWith('__doc__:'))_msgHtml=`<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" style="vertical-align:middle;margin-right:3px;flex-shrink:0;"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>${esc(_rawMsg.slice(8))||'Document'}`;
      else _msgHtml=esc(_rawMsg||'Tap to chat');
      // Ticks appear only before MY OWN last message, never on a message I received.
      if(_tkState)_msgHtml=tickMarkup(_tkState,'inb')+_msgHtml;
      const av=o.photo?`<img src="${o.photo}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`:'👤';
      f.innerHTML+=`<div style="display:flex;align-items:center;gap:10px;padding:12px;border-bottom:1px solid var(--brd);cursor:pointer;${unread>0?'background:rgba(10,60,109,.04);':''}" onclick="openChat('${e2(o.name||'User')}','${ouid||''}')">
        <div style="position:relative;flex-shrink:0;width:50px;height:50px;">
          <div class="${statusRingOutlineClass(ouid)}" style="width:50px;height:50px;border-radius:50%;overflow:hidden;background:#ddd;display:flex;align-items:center;justify-content:center;font-size:20px;border:2px solid var(--btnB);">${av}</div>
          <div style="position:absolute;bottom:1px;right:1px;width:13px;height:13px;border-radius:50%;border:2px solid var(--card);background:${st.cls==='online'?'#2ECC71':st.cls==='busy'?'#e74c3c':'#95a5a6'};z-index:2;"></div>
        </div>
        <div style="flex:1;min-width:0;">
          <b style="font-size:13px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${unread>0?'color:var(--btnB);':''}">${esc(o.name||'User')}</b>
          ${o.uni?`<p style="font-size:10px;color:var(--sub);margin:1px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${ic('landmark')} ${esc(o.uni)}</p>`:''}
          <p class="inbox-presence" style="font-size:11px;color:${_presenceText?'var(--btnB)':(unread>0?'var(--txt)':'var(--sub)')};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;${_presenceText||unread>0?'font-weight:bold;':''};display:flex;align-items:center;">${esc(_presenceText||'')||_msgHtml}</p>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;">
          ${unread>0
            ?`<div style="background:var(--btnB);color:#fff;border-radius:10px;min-width:20px;height:20px;font-size:11px;display:inline-flex;align-items:center;justify-content:center;font-weight:bold;padding:0 5px;">${unread>9?'9+':unread}</div>`
            :`<span style="font-size:10px;color:var(--sub);">${sum.lastTime||data.lastTime||''}</span>`}
        </div>
      </div>`;
    });
  };
  if(sn){_execRender(sn);return;}
  db.collection('chats').where('participants','array-contains',CU.uid).get().then(_execRender).catch(e=>console.log(e));
}
function reportUser(uid,name){
  if(!uid)return;
  const reason=prompt(`Report ${name}?\nPlease briefly describe the reason:`);
  if(!reason)return;
  db.collection('reports').add({reportedUid:uid,reportedName:name,reporterUid:CU.uid,reporterName:MP?.name||'',reason,createdAt:firebase.firestore.FieldValue.serverTimestamp()})
    .then(()=>showToast('🚩 Report submitted. Thank you.'))
    .catch(()=>showToast('❌ Could not submit report'));
}

// ── NOTIFICATIONS (information + shortcut only; actions live in Find) ──
function notifTimeHtml(n){
  const raw=n.createdAt?.toMillis?.()||(n.createdAt?.seconds?n.createdAt.seconds*1000:0);
  if(!raw)return '';
  const d=new Date(raw),nowD=new Date(),diff=Math.max(0,nowD-d),mins=Math.floor(diff/60000),hours=Math.floor(diff/3600000);
  const time=d.toLocaleTimeString(appLang==='fr'?'fr-FR':'en-US',{hour:'numeric',minute:'2-digit'});
  if(mins<1)return appLang==='fr'?'À l’instant':'Just now';
  if(hours<1)return appLang==='fr'?`Il y a ${mins} min`:`${mins} min ago`;
  if(d.toDateString()===nowD.toDateString())return appLang==='fr'?`Aujourd’hui à ${time}`:`Today at ${time}`;
  const y=new Date(nowD);y.setDate(y.getDate()-1);
  if(d.toDateString()===y.toDateString())return appLang==='fr'?`Hier à ${time}`:`Yesterday at ${time}`;
  const dayDiff=Math.floor((new Date(nowD.toDateString())-new Date(d.toDateString()))/86400000);
  if(dayDiff<7)return d.toLocaleDateString(appLang==='fr'?'fr-FR':'en-US',{weekday:'short'})+' '+time;
  return d.toLocaleDateString(appLang==='fr'?'fr-FR':'en-US',{month:'short',day:'numeric',year:d.getFullYear()!==nowD.getFullYear()?'numeric':undefined})+(appLang==='fr'?' à ':' at ')+time;
}
function cleanDisplayName(value,fallback='Student'){
  const name=String(value||fallback).trim().replace(/\s+/g,' ');
  const words=name.split(' ');
  if(words.length>1&&words.length%2===0){
    const half=words.length/2;
    if(words.slice(0,half).join(' ').toLowerCase()===words.slice(half).join(' ').toLowerCase())return words.slice(0,half).join(' ');
  }
  return name;
}
function notifAlertText(n){
  const profile=(allUsers||[]).find(u=>u.uid===(n.requesterUid||n.fromUid||n.toUid))||{};
  const name=esc(cleanDisplayName(n.personName||n.requesterName||profile.name,'Someone')),group=esc(n.groupName||'the group');
  const groupTarget=appLang==='fr'?`le groupe ${group}`:`${group}'s group`;
  const groupWithCourse=n.courseSubject?`${groupTarget}${appLang==='fr'?' — ':' for '}${esc(n.courseSubject)}`:groupTarget;
  if(n.kind==='groupJoinRequest'&&(n.state==='accepted'||n.state==='declined')){
    return t(n.state==='accepted'?'group_request_accepted_sentence':'group_request_declined_sentence')
      .replace('{requester}',esc(cleanDisplayName(n.requesterName||profile.name,'Student')))
      .replace('{group}',groupWithCourse)
      .replace('{decider}',esc(n.handledByName||'Admin'));
  }
  if(n.kind==='studyInvite'){
    if(n.state==='pending')return n.role==='sender'?`You sent a study invitation to ${name}.`:`${name} sent you a study invitation.`;
    if(n.state==='accepted')return n.role==='sender'?`${name} accepted your study invitation.`:`You accepted ${name}'s study invitation.`;
    return n.role==='sender'?`${name} declined your study invitation.`:`You declined ${name}'s study invitation.`;
  }
  if(n.kind==='groupInvite'){
    if(n.state==='pending')return n.role==='sender'?`You invited ${name} to join ${groupTarget}.`:`${name} invited you to join ${groupTarget}.`;
    if(n.state==='accepted')return n.role==='sender'?`${name} accepted your invitation for ${groupTarget}.`:`You accepted ${groupTarget}.`;
    return n.role==='sender'?`${name} declined your invitation for ${groupTarget}.`:`You declined the invitation to ${groupTarget}.`;
  }
  if(n.kind==='groupJoinRequest')return appLang==='fr'?`${name} veut rejoindre ${groupWithCourse}.`:`${name} wants to join ${groupWithCourse}.`;
  if(n.kind==='groupJoinStatus'){
    if(n.state==='pending')return appLang==='fr'?`Ta demande pour rejoindre ${groupWithCourse} est en attente d’approbation.`:`Your request to join ${groupWithCourse} is waiting for approval.`;
    return n.state==='accepted'?(appLang==='fr'?`Ta demande pour rejoindre ${groupWithCourse} a été acceptée.`:`Your request to join ${groupWithCourse} was accepted.`):(appLang==='fr'?`Ta demande pour rejoindre ${groupWithCourse} a été refusée.`:`Your request to join ${groupWithCourse} was declined.`);
  }
  if(n.kind==='groupMembership'){
    const actor=esc(cleanDisplayName(n.actorName||'Admin'));
    const target=esc(cleanDisplayName(n.targetName||'Student'));
    if(n.action==='blocked')return appLang==='fr'?`Vous avez été bloqué du groupe ${group} par ${actor}. Vous ne pouvez plus écrire jusqu’au déblocage.`:`You were blocked from writing in ${groupTarget} by ${actor}. You cannot write until you are unblocked.`;
    if(n.action==='unblocked')return appLang==='fr'?`Vous avez été débloqué du groupe ${group} par ${actor}. Vous pouvez maintenant écrire dans le groupe.`:`You were unblocked in ${groupTarget} by ${actor}. You can now write in the group.`;
    return appLang==='fr'?`Vous avez été retiré du groupe ${group} par ${actor}.`:`You were removed from ${groupTarget} by ${actor}.`;
  }
  return esc(n.body||n.title||'You have a new notification.');
}
function openInvitationUpdates(id){
  setDataRefresh(true);
  markN(id);
  tab('find');
  setTimeout(()=>{
    const b=document.querySelector('#findTopTabs [data-find-tab="invites"]');
    if(b)switchFindTop('invites',b);
    setTimeout(()=>{const card=document.querySelector(`[data-notif-id="${CSS.escape(id)}"]`);if(card){card.classList.add('notif-focus');card.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>card.classList.remove('notif-focus'),1800);}},80);
    setTimeout(()=>setDataRefresh(false),40);
  },80);
}
async function openPostNotification(id,postId){
  setDataRefresh(true);
  try{
    markN(id);
    if(!postId){
      const ns=await db.collection('notifications').doc(id).get();
      const n=ns.data()||{};
      postId=n.postId||'';
      if(!postId&&n.body){
        const ps=await db.collection('posts').where('text','==',n.body).limit(1).get();
        if(!ps.empty)postId=ps.docs[0].id;
      }
    }
    if(!postId){tab('home');return;}
    await refreshPostsForNotification().catch(async()=>{
      const snap=await db.collection('posts').doc(postId).get();
      if(snap.exists)cachedPosts=[{id:postId,...snap.data()},...cachedPosts.filter(p=>p.id!==postId)];
    });
    tab('home');
    await new Promise(r=>setTimeout(r,180));
    renderHome(cachedPosts,Math.max(_feedShown,cachedPosts.length));
    const card=document.querySelector(`[data-post-id="${CSS.escape(postId)}"]`);
    if(card){card.classList.add('notif-focus');card.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(()=>card.classList.remove('notif-focus'),1800);}
  }finally{
    setTimeout(()=>setDataRefresh(false),260);
  }
}
function notifCardHtml(n){
  const icon=n.kind==='groupInvite'||n.kind==='groupJoinRequest'||n.kind==='groupJoinStatus'||n.kind==='groupMembership'?'👥':n.kind==='studyInvite'?'🤝':(n.icon||'🔔');
  const isInvite=['studyInvite','groupInvite','groupJoinRequest','groupJoinStatus'].includes(n.kind);
  const isPost=n.kind==='post'||(n.icon==='📢'&&!!n.body);
  const action=isPost?`openPostNotification('${e2(n.id)}','${e2(n.postId||'')}')`:n.kind==='groupJoinRequest'?`openGroupRequestTarget('${e2(n.id)}','${e2(n.groupId||'')}','${e2(n.requesterUid||'')}')`:n.kind==='groupJoinStatus'?`openGroupStatusTarget('${e2(n.id)}','${e2(n.groupId||'')}','${e2(n.groupName||'')}','${e2(n.requesterUid||'')}')`:isInvite?`openInvitationUpdates('${e2(n.id)}')`:`markN('${e2(n.id)}')`;
  const hint=isInvite||isPost?(appLang==='fr'?'Appuyer pour voir':'Tap to view'):(appLang==='fr'?'Appuyer pour marquer comme lu':'Tap to mark as read');
  return `<div class="notif alertCard ${n.read?'':'unread'}" data-notif-id="${e2(n.id)}" onclick="${action}">
    <span class="alertIcon">${icon}</span>
    <div class="alertBody"><b>${notifAlertText(n)}</b><div class="alertHint">${hint}</div><time>${notifTimeHtml(n)}</time></div>
    ${!n.read?`<div class="alertDot"></div>`:''}
  </div>`;
}
function openGroupRequestTarget(id,groupId,requesterUid){
  setDataRefresh(true);
  markN(id);
  if(groupId)openManageGroup(groupId,requesterUid||'');
  else setDataRefresh(false);
}
function openGroupStatusTarget(id,groupId,groupName,requesterUid){
  setDataRefresh(true);
  markN(id);
  const n=cachedNotifs.find(x=>x.id===id);
  if(n?.state==='accepted'&&groupId)openManageGroup(groupId,requesterUid||n.requesterUid||'');
  else setDataRefresh(false);
}
function joinRequestCardHtml(n){
  const profile=(allUsers||[]).find(u=>u.uid===n.requesterUid)||{};
  const requesterName=cleanDisplayName(n.requesterName||profile.name,'Student');
  const requesterPhoto=n.requesterPhoto||profile.photo||'';
  const av=requesterPhoto?`<img src="${requesterPhoto}" style="width:100%;height:100%;object-fit:cover;">`:esc((requesterName||'?')[0]||'?').toUpperCase();
  const loc=[n.requesterCountry,n.requesterUni,n.requesterCourse].filter(Boolean).join(' • ');
  const handled=n.state==='accepted'||n.state==='declined';
  const handledLine=handled
    ?t(n.state==='accepted'?'group_request_accepted_sentence':'group_request_declined_sentence')
      .replace('{requester}',esc(requesterName))
      .replace('{group}',appLang==='fr'?`le groupe ${esc(n.groupName||'le groupe')}`:`${esc(n.groupName||'the group')}'s group`)
      .replace('{decider}',`<b>${esc(n.handledByName||'Admin')}</b>`)
    :'';
  return `<div class="notif inviteCard ${n.read?'':'unread'}" onclick="markN('${n.id}')" style="display:flex;gap:10px;align-items:flex-start;padding:12px 10px;border-bottom:1px solid var(--brd);border-left:3px solid #7b2ff7;">
    <div style="width:40px;height:40px;border-radius:50%;background:#dbe2f0;display:flex;align-items:center;justify-content:center;font-weight:800;overflow:hidden;flex-shrink:0;cursor:pointer;" onclick="event.stopPropagation();openProfile('${n.requesterUid}')">${av}</div>
    <div style="flex:1;overflow:hidden;">
      <div style="font-size:10.5px;font-weight:800;color:#7b2ff7;text-transform:uppercase;letter-spacing:.03em;">${t('group_notif_label')}</div>
      <p style="font-size:11.5px;margin:3px 0;">${handled?handledLine:`<b style="color:var(--txt);cursor:pointer;" onclick="event.stopPropagation();openProfile('${n.requesterUid}')">${esc(requesterName)}</b> ${t('group_wants_to_join')} <b>${esc(n.groupName||'')}${appLang==='fr'?'':'\'s group'}</b>`}</p>
      ${loc?`<p style="font-size:11px;color:var(--sub);margin:2px 0;">${esc(loc)}</p>`:''}
      ${handled?'':`<div style="font-size:11px;color:#7b2ff7;font-weight:700;margin-top:7px;">${t('pending')}</div>`}
    </div>
    ${!n.read?`<div style="width:8px;height:8px;border-radius:50%;background:#1e88e5;flex-shrink:0;margin-top:4px;"></div>`:''}
  </div>`;
}
function joinStatusCardHtml(n){
  const state=n.state||'pending';
  const groupTarget=appLang==='fr'?`le groupe ${esc(n.groupName||'le groupe')}`:`${esc(n.groupName||'the group')}'s group`;
  const line=(state==='pending'?t('group_request_waiting'):state==='accepted'?t('group_request_was_accepted'):t('group_request_was_declined')).replace('{group}',groupTarget);
  const action=state==='accepted'
    ?`<button class="btn grp-open" style="width:auto;padding:7px 14px;font-size:12px;" onclick="event.stopPropagation();openGroup('${n.groupId}','${e2(n.groupName||'')}')">${t('group_open')}</button>`
    :state==='declined'
    ?`<button class="btn inv" style="width:auto;padding:7px 14px;font-size:12px;" onclick="event.stopPropagation();requestJoinAgain('${n.groupId}','${e2(n.groupName||'')}')">${t('group_request_again')}</button>`
    :'';
  return `<div class="notif inviteCard ${n.read?'':'unread'}" onclick="markN('${n.id}')" style="display:flex;gap:10px;align-items:flex-start;padding:12px 10px;border-bottom:1px solid var(--brd);border-left:3px solid #7b2ff7;">
    <span style="font-size:20px;flex-shrink:0;">👥</span>
    <div style="flex:1;overflow:hidden;">
      <div style="font-size:10.5px;font-weight:800;color:#7b2ff7;text-transform:uppercase;letter-spacing:.03em;">${t('group_notif_label')}</div>
      <b style="font-size:13.5px;display:block;">${esc(n.groupName||'')}</b>
      <p style="font-size:11.5px;color:var(--sub);margin:3px 0;">${line}</p>
      ${action?`<div style="display:flex;gap:6px;margin-top:7px;flex-wrap:wrap;">${action}</div>`:''}
    </div>
    ${!n.read?`<div style="width:8px;height:8px;border-radius:50%;background:#1e88e5;flex-shrink:0;margin-top:4px;"></div>`:''}
  </div>`;
}
function inviteCardHtml(n){
  const isGroup=n.kind==='groupInvite';
  const isSender=n.role==='sender';
  const state=n.state||'pending';
  const personName=n.personName||n.requesterName||n.fromName||n.toName||'Someone';
  const av=n.personPhoto?`<img src="${n.personPhoto}" style="width:100%;height:100%;object-fit:cover;">`:esc((personName||'?')[0]||'?').toUpperCase();
  const typeLabel=isGroup?t('invite_card_group'):t('invite_card_study');
  const subject=isGroup?(n.groupName||''):(n.course||'');
  const stateLabel=state==='accepted'?t('invite_state_accepted'):state==='declined'?t('invite_state_declined'):'';
  const target=isGroup?(appLang==='fr'?`le groupe ${esc(subject)}`:`${esc(subject)}'s group`):esc(subject);
  let line='';
  if(state==='pending')line=isGroup?t('invite_line_group_pending').replace('{group}',`<b>${esc(subject)}</b>`):`${t('invite_line_study_pending')} ${esc(subject)}.`;
  else if(isSender)line=(state==='accepted'?t('invite_line_sender_accepted'):t('invite_line_sender_declined')).replace('{target}',target);
  else line=t(state==='accepted'?'invite_line_received_accepted':'invite_line_received_declined').replace('{person}',esc(personName)).replace('{target}',target);
  const namePrefix=(!isSender&&state!=='pending')?'':`<b style="color:var(--txt);">${esc(personName)}</b> `;
  let actions='';
  if(state==='pending'&&!isSender){
    const fn=isGroup?`respondGroupInvite('${n.id}','${n.groupId}',true)`:`respondStudyInvite('${n.inviteId}',true)`;
    const fn2=isGroup?`respondGroupInvite('${n.id}','${n.groupId}',false)`:`respondStudyInvite('${n.inviteId}',false)`;
    actions=`<button class="btn inv" style="width:auto;padding:7px 14px;font-size:12px;" onclick="event.stopPropagation();${fn}">${t('accept')}</button>
      <button class="btn r" style="width:auto;padding:7px 14px;font-size:12px;" onclick="event.stopPropagation();${fn2}">${t('decline')}</button>`;
  }else if(state==='pending'&&isSender){
    actions=`<span style="font-size:11px;color:#7b2ff7;font-weight:700;">${t('pending')}</span>`;
  }else if(state==='accepted'){
    actions=isGroup
      ?`<button class="btn grp-open" style="width:auto;padding:7px 14px;font-size:12px;" onclick="event.stopPropagation();openGroup('${n.groupId}','${e2(n.groupName||'')}')">${t('group_open')}</button>`
      :`<button class="btn" style="width:auto;padding:7px 14px;font-size:12px;" onclick="event.stopPropagation();openChatFromInvite('${n.inviteId}')">${t('home_message')}</button>`;
  }else if(state==='declined'&&isSender){
    actions=isGroup
      ?`<button class="btn inv" style="width:auto;padding:7px 14px;font-size:12px;" onclick="event.stopPropagation();openManageGroup('${n.groupId}')">${t('group_invite_to_join')}</button>`
      :`<button class="btn inv" style="width:auto;padding:7px 14px;font-size:12px;" onclick="event.stopPropagation();inviteAgainFromCard('${n.fromRecipientUid||''}','${e2(personName)}')">${t('invite_to_study')}</button>`;
  }
  return `<div class="notif inviteCard ${n.read?'':'unread'}" onclick="markN('${n.id}')" style="display:flex;gap:10px;align-items:flex-start;padding:12px 10px;border-bottom:1px solid var(--brd);border-left:3px solid #7b2ff7;">
    <div style="width:40px;height:40px;border-radius:50%;background:#dbe2f0;display:flex;align-items:center;justify-content:center;font-weight:800;overflow:hidden;flex-shrink:0;">${av}</div>
    <div style="flex:1;overflow:hidden;">
      <div style="font-size:10.5px;font-weight:800;color:#7b2ff7;text-transform:uppercase;letter-spacing:.03em;">${typeLabel}</div>
      <p style="font-size:11.5px;color:var(--sub);margin:3px 0;">${namePrefix}${line}</p>
      ${state==='pending'&&n.customMessage?`<p style="font-size:11.5px;font-style:italic;color:var(--sub);margin:3px 0;">“${esc(n.customMessage)}”</p>`:''}
      ${actions?`<div style="display:flex;gap:6px;margin-top:7px;flex-wrap:wrap;">${actions}</div>`:''}
    </div>
    ${!n.read?`<div style="width:8px;height:8px;border-radius:50%;background:#1e88e5;flex-shrink:0;margin-top:4px;"></div>`:''}
  </div>`;
}
async function openChatFromInvite(inviteId){
  try{
    const s=await db.collection('studyInvites').doc(inviteId).get();
    if(!s.exists)return showToast(t('invite_not_found'));
    const inv=s.data();
    const otherUid=inv.fromUid===CU.uid?inv.toUid:inv.fromUid;
    const otherName=inv.fromUid===CU.uid?inv.toName:inv.fromName;
    tab('msgs');openChat(otherName||'',otherUid);
  }catch(e){showToast('❌ '+e.message);}
}
let cachedNotifs=[];
async function hydrateGroupRequestProfiles(notifs){
  const stale=notifs.filter(n=>n.kind==='groupJoinRequest'&&n.groupId&&n.requesterUid&&(!n.requesterName||n.requesterName==='Student'||!n.courseSubject));
  if(!stale.length)return;
  await Promise.all(stale.map(async n=>{
    try{
      const [snap,groupSnap]=await Promise.all([db.collection('users').doc(n.requesterUid).get(),db.collection('groups').doc(n.groupId).get()]);
      const u=snap.data()||{},g=groupSnap.data()||{};
      if(!u.name&&!u.photo&&!g.courseSubject)return;
      const patch={};
      if(u.name)patch.requesterName=u.name;
      if(u.photo)patch.requesterPhoto=u.photo;
      if(g.courseSubject)patch.courseSubject=g.courseSubject;
      Object.assign(n,patch);
      await db.collection('notifications').doc(n.id).set(patch,{merge:true});
    }catch(e){}
  }));
  const f=el('notifL');
  if(f&&cachedNotifs.length){f.innerHTML=cachedNotifs.map(n=>notifCardHtml(n)).join('');}
  renderFindInvites();
}
function setupNotifL(){
  if(notifUnsub)notifUnsub();
  notifUnsub=db.collection('notifications').where('toUid','==',CU.uid).onSnapshot(sn=>{
    const notifs=sn.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
    cachedNotifs=notifs;
    hydrateGroupRequestProfiles(notifs);
    const unread=notifs.filter(n=>!n.read).length;
    const nb=el('notifB');nb.textContent=unread>9?'9+':unread;nb.style.display=unread>0?'inline-flex':'none';
    const newPending=new Set(notifs.filter(n=>n.kind==='groupJoinStatus'&&n.state==='pending').map(n=>n.groupId));
    const changed=newPending.size!==myPendingJoinGroupIds.size||[...newPending].some(id=>!myPendingJoinGroupIds.has(id));
    myPendingJoinGroupIds=newPending;
    if(changed&&el('Phome')?.style.display!=='none')renderHome(cachedPosts,_feedShown);
    const f=el('notifL');
    if(!notifs.length){f.innerHTML="<p style='text-align:center;color:#888;'>No notifications</p>";}
    else{f.innerHTML='';notifs.forEach(n=>{f.innerHTML+=notifCardHtml(n);});}
    renderFindInvites();
  },e=>console.log('notif:',e));
}
function renderFindInvites(){
  const f=el('findInvitesL');
  if(!f)return;
  const now=Date.now(),RETENTION_MS=24*60*60*1000;
  const inviteKinds=new Set(['studyInvite','groupInvite']);
  const items=cachedNotifs.filter(n=>{
    if(!inviteKinds.has(n.kind))return false;
    if(n.state==='pending')return true;
    const stamp=n.respondedAt?.toMillis?.()||(n.respondedAt?.seconds? n.respondedAt.seconds*1000:0)||n.createdAt?.toMillis?.()||(n.createdAt?.seconds? n.createdAt.seconds*1000:0);
    return !stamp||now-stamp<=RETENTION_MS;
  });
  if(!items.length){f.innerHTML='';return;}
  f.innerHTML=`<p style="font-weight:bold;font-size:13px;margin-bottom:8px;">${t('find_invites_updates')}</p>`+items.map(n=>inviteActionCardHtml(n)).join('')+`<div style="height:10px;"></div>`;
}
function inviteActionCardHtml(n){
  if(n.kind==='groupJoinRequest')return joinRequestCardHtml(n);
  if(n.kind==='groupJoinStatus')return joinStatusCardHtml(n);
  return inviteCardHtml(n);
}
function markN(id){db.collection('notifications').doc(id).update({read:true}).catch(()=>{});}
function clearNotifs(){
  const updateKinds=new Set(['studyInvite','groupInvite','groupJoinRequest','groupJoinStatus']);
  db.collection('notifications').where('toUid','==',CU.uid).get().then(async sn=>{
    // Only invitations/requests still waiting for an answer are protected.
    const toDelete=sn.docs.filter(d=>{const n=d.data();return !(updateKinds.has(n.kind)&&n.state==='pending');});
    for(let i=0;i<toDelete.length;i+=400){
      const b=db.batch();
      toDelete.slice(i,i+400).forEach(d=>b.delete(d.ref));
      await b.commit();
    }
  }).then(()=>showToast(typeof appLang!=='undefined'&&appLang==='fr'?'Notifications effacées.':'Notifications cleared.')).catch(e=>showToast('❌ Could not clear notifications'+(e?.code?' ('+e.code+')':'')));
}

// ── I18N (merged from user branch) ──
const I18N={
  fr:{
    install_title:'Installer l’application StudyLink',install_hint:'Installez-la comme une vraie application, pas comme un simple raccourci.',install_button:'Installer l’app',install_close:'Fermer',install_manual:'Pour une vraie application : ouvrez ⋮ → « Install and create shortcut » → « Install ». Ne choisissez pas « Create shortcut ».',install_success:'StudyLink est en cours d’installation comme application.',install_error:'Utilisez le menu Chrome et choisissez « Install », pas « Create shortcut ».',install_done:'StudyLink est installé comme application sur votre écran d’accueil.',
    home_feed_title:'Fil communautaire',loading:'Chargement...',home_no_posts:'Aucune publication pour l’instant. Sois le premier ! 🎓',
    home_join_group:'Rejoindre le groupe',home_message:'Message',home_load_more:'Voir plus',
    badge_needs_help:'Besoin d’aide',badge_can_help:'Peut aider',
    hdr_online:'En ligne',st_add_card:'Ajouter un statut',hdr_offline:'Hors ligne',pres_typ1:'écrit...',pres_typN:'écrivent...',pres_rec1:'enregistre...',pres_recN:'enregistrent...',pres_and:'et',pres_others:'autres',pres_someone:'Quelqu’un',voice_message:'Message vocal',audio_label:'Audio',voice_failed_title:'Échec de l’envoi vocal',voice_failed_hint:'Vérifiez la connexion puis réessayez.',video_failed:'Échec de l’envoi de la vidéo',status_online:'🟢 En ligne',status_busy:'🔴 Occupé',
    find_title:'Recherche & Match',find_search_ph:'Rechercher un nom, une filière, un cours, une université ou un pays',
    find_tab_all:'Tous',find_tab_match:'Match',find_tab_favs:'Favoris',
    find_loading:'Chargement des étudiants...',find_no_results:'Aucun étudiant trouvé.',
    find_you_badge:'Toi',find_match_label:'Match',find_own_profile:'C’est ton profil',
    find_top_students:'Étudiants',find_top_groups:'Groupes',find_top_library:'Bibliothèque',
    find_groups_search_ph:'Rechercher un groupe...',find_loading_groups:'Chargement des groupes...',
    find_groups_error:'Impossible de charger les groupes.',find_no_groups:'Aucun groupe pour l’instant.',
    find_my_groups:'Mes groupes',find_discover_groups:'Découvrir',find_manage_group:'Gérer',
    find_library_empty:'Aucun cours pour l’instant. Reviens bientôt !',library_resources_empty:'Aucune ressource pour l’instant. Reviens bientôt !',
    library_courses_count:'cours',library_all_categories:'Toutes les catégories',
    postRequestToJoin:'Demande d’accès',postWhoCanJoin:'Qui peut rejoindre ton groupe ?',
    rule_anyone:'Tout le monde',rule_country:'Mon pays',rule_university:'Mon université',rule_major:'Mes cours',rule_request:'Sur demande',
    group_open:'Ouvrir le groupe',pending:'En attente',group_request_to_join:'Demander à rejoindre',
    group_who_can_join:'Qui peut rejoindre ?',group_how_can_join:'Comment peuvent-ils rejoindre ?',group_direct_join:'Adhésion directe',
    role_owner:'Propriétaire',role_admin:'Admin',role_member:'Membre',group_make_admin:'Nommer admin',group_remove_admin:'Retirer admin',
    group_remove_member:'Retirer du groupe',group_confirm_remove:'Retirer ce membre du groupe ?',group_member_removed:'Membre retiré',
    group_block_member:'Bloquer',group_unblock_member:'Débloquer',group_confirm_block:'Bloquer cette personne ? Elle restera membre mais ne pourra pas écrire dans le groupe.',group_member_blocked:'Membre bloqué',group_member_unblocked:'Membre débloqué',group_blocked_generic:'❌ Vous ne pouvez pas rejoindre ce groupe',group_blocked_write:'Tu es bloqué dans ce groupe et tu ne peux pas écrire.',
    group_exit:'Quitter le groupe',group_confirm_exit:'Quitter ce groupe ?',group_exited:'Vous avez quitté le groupe',
    group_who_can_invite:'Qui peut inviter ?',group_invite_owner_only:'Propriétaire uniquement',group_invite_admins_only:'Admins uniquement',group_invite_owner_admins:'Propriétaire/Admins',group_member_check:'Membre',
    post_group_settings_hint:'Tu pourras modifier ces règles à tout moment après la création, dans Paramètres du groupe.',
    group_admin_added:'Nommé admin',group_admin_removed:'Admin retiré',group_not_authorized:'❌ Tu n’es pas autorisé à faire ça',group_created_by:'Créé par',group_created_on:'Créé le',group_edit_info:'Modifier les infos du groupe',
    group_resources:'Ressources',group_resources_error:'Impossible de charger les ressources.',group_resource_title_ph:'Titre (ex. Notes chapitre 1)',group_resource_link_ph:'Lien (facultatif, ex. Google Drive)',group_resource_file_label:'Document ou fichier (facultatif)',group_resource_file:'Document',group_resource_title_required:'❌ Le titre est requis',group_resource_link_or_file:'Ajoute un lien ou un document.',group_resource_invalid_link:'Le lien doit commencer par http:// ou https://',group_resource_upload_failed:'Échec du téléversement du document.',group_resource_add:'Ajouter une ressource',group_resources_empty:'Aucune ressource pour l’instant.',group_resource_added:'Ressource ajoutée',
    group_search:'Rechercher',group_search_ph:'Rechercher dans les messages...',
    group_notifications:'Notifications',group_mute:'Couper les notifications',group_unmute:'Réactiver les notifications',group_muted:'🔕 Groupe en sourdine',group_unmuted:'🔔 Notifications réactivées',
    group_share_invite:'Partager / Inviter',group_link_copied:'🔗 Lien copié',
    group_report:'Signaler le groupe',group_report_prompt:'Pourquoi signales-tu ce groupe ?',group_report_sent:'Signalement envoyé',
    group_leave:'Quitter le groupe',
    group_invite_not_eligible_title:'⚠️ Invitation non envoyée',group_invite_reason_country_short:'Autre pays',group_invite_reason_university_short:'Autre université',group_invite_reason_major_short:'Cours différent',group_invite_reason_country_msg:'Tu ne peux inviter que des étudiants de ton pays.',group_invite_reason_university_msg:'Tu ne peux inviter que des étudiants de ton université.',group_invite_reason_major_msg:'Tu ne peux inviter que des étudiants de ton cours/filière.',group_view_only:'Lecture seule',
    group_settings:'Paramètres du groupe',group_info:'Infos du groupe',group_settings_readonly:'Seul le propriétaire peut modifier ces paramètres.',
    group_who_can_be_invited:'Qui peut être invité ?',group_save_settings:'Enregistrer',group_settings_saved:'Paramètres enregistrés',
    group_delete:'Supprimer le groupe',group_confirm_delete:'Supprimer définitivement ce groupe ? Cette action est irréversible.',
    group_deleted:'Groupe supprimé',
    group_still_pending:'Ta demande est toujours en attente',group_request_sent:'Demande envoyée. En attente d’approbation.',
    group_request_sent_btn:'Demande envoyée',group_request_already_handled:'Cette demande a déjà été traitée',
    group_wants_to_join:'Veut rejoindre',group_request_waiting:'Ta demande d’adhésion est en attente d’approbation.',
    group_request_was_accepted:'Ta demande pour rejoindre {group} a été acceptée.',group_request_was_declined:'Ta demande pour rejoindre {group} a été refusée.',group_request_accepted_sentence:'La demande de {requester} pour rejoindre {group} a été acceptée par {decider}.',group_request_declined_sentence:'La demande de {requester} pour rejoindre {group} a été refusée par {decider}.',
    group_request_again:'Demander à rejoindre',group_notif_label:'Invitation de groupe',
    group_refused_country:'❌ Ce groupe est réservé aux étudiants du même pays',
    group_refused_university:'❌ Ce groupe est réservé aux étudiants de la même université',
    group_refused_major:'❌ Ce groupe est réservé aux étudiants de la même matière',
    group_refused_generic:'❌ Tu n’es pas éligible pour rejoindre ce groupe',
    notif_join_request_title:'Nouvelle demande',notif_join_request_body:'veut rejoindre',
    group_loading:'Chargement...',group_no_pending:'Aucune demande en attente',
    accept:'Accepter',decline:'Refuser',group_member_added:'Membre ajouté',
    group_request_declined:'Demande refusée',group_pending_requests:'Demandes en attente',
    group_members_label:'Membres',group_invite_members:'Inviter des membres',group_invite:'Inviter',
    group_already_member:'Déjà membre',group_invite_sent:'Invitation envoyée à {name}',
    notif_group_invite_title:'Invitation à un groupe',notif_group_invite_body:'t’a invité à rejoindre',
    notif_request_accepted_title:'Demande acceptée',notif_request_accepted_body:'Ta demande pour rejoindre le groupe a été acceptée !',
    notif_request_declined_title:'Demande refusée',notif_request_declined_body:'Ta demande pour rejoindre le groupe a été refusée.',
    alerts_hint:'Information et raccourcis — les actions sont dans Invitations & mises à jour.',invite_to_study:'Inviter à étudier',invite_another_course:'Inviter pour un autre cours',invite_pending:'Invitation en attente',invite_sent_btn:'Invitation envoyée',find_invites_updates:'Invitations & mises à jour',invite_not_authorized:'Tu ne peux pas répondre à cette invitation.',invite_already_handled:'Cette invitation a déjà été traitée.',
    invite_header_hint:'Choisis un cours pour cette invitation',invite_pick_course:'❌ Choisis un cours',
    invite_already_accepted:'Vous étudiez déjà ce cours ensemble',
    invite_card_study:'Invitation à étudier',invite_card_group:'Invitation de groupe',
    invite_state_accepted:'Acceptée',invite_state_declined:'Refusée',
    invite_line_study_pending:'t’a invité à étudier',invite_line_group_pending:'t’a invité à rejoindre le groupe {group}.',
    invite_line_sender_accepted:'a accepté ton invitation pour {target}.',invite_line_sender_declined:'a refusé ton invitation pour {target}.',invite_line_received_accepted:'Tu as accepté l’invitation de {person} pour {target}.',invite_line_received_declined:'Tu as refusé l’invitation de {person} pour {target}.',
    invite_line_you_accepted:'Tu as accepté l’invitation.',invite_line_you_declined:'Tu as refusé l’invitation.',
    invite_line_you_joined:'Tu as rejoint le groupe.',
    invite_again:'Inviter à nouveau',study_together_label:'Vous étudiez ensemble',group_invite_to_join:'Inviter à rejoindre',
    invite_course_label:'Cours (optionnel)',invite_type_label:'Type d’étude',
    invite_message_label:'Message (optionnel)',invite_message_ph:'Étudions ensemble...',
    invite_send:'Envoyer l’invitation',invite_sent:'Invitation envoyée',
    invite_already_pending:'Une invitation est déjà en attente',invite_not_found:'Invitation introuvable',
    invite_accepted:'Invitation acceptée',invite_declined:'Invitation refusée',
    notif_study_invite_title:'Invitation à étudier',
    notif_study_accepted_title:'Invitation acceptée',notif_study_accepted_body:'a accepté ton invitation à étudier',
    notif_study_declined_title:'Invitation refusée',notif_study_declined_body:'a refusé ton invitation à étudier',
    post_title:'Créer une publication',post_as_label:'Publier en tant que :',postWhoCanSee:'Qui peut voir ta publication ?',postAnyone:'Tout le monde',postCountry:'Uniquement mon pays',postUniversity:'Uniquement mon université',postMajorCourse:'Uniquement ma filière / mon cours',
    post_individual:'Individuel',post_study_group:'Groupe d’étude',
    post_group_name_label:'Nom du groupe :',post_group_name_ph:'ex. Python Coders...',post_group_name_required:'❌ Le nom du groupe est requis',post_group_photo_label:'Photo du groupe (facultatif) :',post_group_desc_label:'Description du groupe :',post_group_desc_ph:'De quoi parle ce groupe ?',
    post_tags_label:'Matières :',group_course_subject_label:'Cours / Matière du groupe (facultatif) :',post_message_label:'Ton message :',post_message_ph:'Écris ta demande d’étude...',subject_search_ph:'Rechercher une matière ou une technologie...',
    post_submit:'Publier sur le fil',
    msgs_title:'Messages',msgs_tab_private:'Privé',msgs_tab_groups:'Groupes',msgs_no_groups:'Aucun groupe pour le moment.',msgs_search_ph:'Rechercher une conversation...',file_open:'Ouvrir',msgs_no_convos:'Aucune conversation pour l’instant.',
    me_title:'Mon profil',me_account:'Compte',me_disconnect:'Se déconnecter',me_edit_profile:'Modifier le profil',
    me_full_name_ph:'Nom complet',me_bio_ph:'Bio / À propos de toi...',me_select_country:'Choisir un pays',
    me_university_ph:'Université / École',me_course_ph:'Filière / Matière principale',me_year_ph:'Année d’étude',
    me_languages_label:'Langues',me_languages_ph:'ex. Français, Anglais...',
    me_skills_label:'Compétences',me_skills_ph:'ex. Python, Maths...',
    me_here_to_label:'Je suis ici pour :',me_get_help:'Besoin d’aide',me_give_help:'Apporter de l’aide',me_both:'Les deux',
    me_save:'Enregistrer',me_cancel:'Annuler',me_app_settings:'Paramètres de l’app',
    me_toast_name_required:'❌ Le nom est requis',me_toast_saved:'Enregistré !',
    profile_title:'Profil',
    chat_search_ph:'Rechercher des messages...',chat_msg_ph:'Message...',
    chat_voice_hint:'Maintenez · glissez ↑ pour verrouiller · touchez le micro pour envoyer',
    media_camera:'Caméra',media_image:'Image',media_video:'Vidéo',media_music:'Musique',media_drive:'Google Drive',
    media_document:'Document',media_poll:'Sondage',media_event:'Événement',media_location:'Position',media_link:'Lien',
    time_active_while_ago:'Actif il y a un moment',time_active_now:'Actif à l’instant',
    time_active_s:'Actif il y a {n}s',time_active_m:'Actif il y a {n} min',time_active_h:'Actif il y a {n} h',
    time_active_yesterday:'Actif hier',time_active_d:'Actif il y a {n}j',time_active_week_ago:'Actif il y a plus d’une semaine',
    msg_seen:'Vu',
    prompt_poll_question:'Question du sondage :',prompt_event_details:'Détails de l’événement :',
    prompt_location:'Position :',prompt_enter_url:'Entre l’URL :',
    group_member:'membre',group_members:'membres',group_not_found:'Groupe introuvable',group_unavailable:'Le groupe est temporairement indisponible. Vérifiez votre connexion et réessayez.',group_name_default:'Groupe',
    st_new_title:'Nouveau statut',st_publish:'Publier',st_photo_label:'Photo (optionnel)',
    st_add_photo:'Ajouter une photo',st_photo_hint:'Notes, bureau de révision, selfie...',
    st_category_label:'Catégorie',st_required_unless_photo:'(obligatoire sauf si tu ajoutes une photo)',stWhoCanSee:'Qui peut voir votre statut ?',stAnyone:'Tout le monde',stCountry:'Uniquement mon pays',stUniversity:'Uniquement mon université',stMajorCourse:'Uniquement ma filière / mon cours',st_not_available:'❌ Ce statut n’est pas disponible pour vous',
    st_subject_label:'Matière (optionnel)',st_link_group_label:'Lier un groupe (optionnel)',
    st_message_label:'Message',st_msg_placeholder:'Dispo pour étudier maintenant, qui veut rejoindre?',
    st_preview_label:'Aperçu',st_expiry_note:'⏱ Ton statut disparaît automatiquement après 24h',
    st_reply_placeholder:'Répondre...',st_cat_dispo:'Disponible',st_cat_revision:'En révision',
    st_cat_aide:"Besoin d'aide",st_cat_givehelp:"Apporter de l'aide",st_cat_session:'Session en cours',st_cat_pause:'Pause',st_cat_objectif:'Objectif atteint',
    st_menu_seenby:'Vu par',st_menu_share:'Partager',st_menu_save:'Enregistrer',st_menu_delete:'Supprimer',
    st_menu_forward:'Transférer',st_menu_message:'Message',st_menu_viewprofile:'Voir profil',st_menu_notif:'Notifications',
    st_menu_hide:'Masquer',st_menu_report:'Signaler',st_seen_none:"Vu par personne pour l'instant",st_seen_count:'Vu par',
    st_toast_published:'Statut publié',st_toast_expired:'❌ Statut expiré',st_toast_deleted:'Statut supprimé',
    st_toast_notif_on:'Notifications activées',st_toast_hidden:'Masqué',st_toast_reported:'Signalement envoyé',
    st_toast_choose_category:'❌ Choisis une catégorie',st_toast_write_message:'❌ Écris un message',st_preview_empty:'Choisis une catégorie, ou ajoute une photo, pour voir l’aperçu',st_preview_photo:'Photo',st_toast_photo_uploading:'❌ Photo en cours d’envoi, patiente',
    st_toast_complete_profile:'❌ Complète d’abord ton profil',st_toast_no_self_reply:'Tu ne peux pas te répondre à toi-même',st_toast_msg_sent:'Message envoyé',st_toast_audio_sent:'Vocal envoyé',
    st_you:'Toi',st_status:'Statut',st_time_ago_min:'Il y a {n} min',st_time_ago_hour:'Il y a {n} h',st_time_remaining:'disparaît dans {n} h',st_join_prefix:'Rejoindre ',st_confirm_delete:'Supprimer ton statut ?',
    st_confirm_notif:'Tu seras notifié quand {name} ajoute un nouveau statut.',
    st_confirm_hide:"Les statuts de {name} n'apparaîtront plus dans tes mises à jour."
  },
  en:{
    install_title:'Install the StudyLink app',install_hint:'Install it as a real app, not as a simple shortcut.',install_button:'Install app',install_close:'Close',install_manual:'For a real app: open ⋮ → “Install and create shortcut” → “Install”. Do not choose “Create shortcut”.',install_success:'StudyLink is being installed as an app.',install_error:'Open the Chrome menu and choose “Install”, not “Create shortcut”.',install_done:'StudyLink is installed as an app on your home screen.',
    home_feed_title:'Community Feed',loading:'Loading...',home_no_posts:'No posts yet. Be the first to post! 🎓',
    home_join_group:'Join Group',home_message:'Message',home_load_more:'Load more',
    badge_needs_help:'Needs Help',badge_can_help:'Can Help',
    hdr_online:'Online',st_add_card:'Add status',hdr_offline:'Offline',pres_typ1:'is typing...',pres_typN:'are typing...',pres_rec1:'is recording...',pres_recN:'are recording...',pres_and:'and',pres_others:'others',pres_someone:'Someone',voice_message:'Voice message',audio_label:'Audio',voice_failed_title:'Voice message failed to send',voice_failed_hint:'Check your connection and try again.',video_failed:'Video upload failed',status_online:'🟢 Online',status_busy:'🔴 Busy',
    find_title:'Find & Match',find_search_ph:'Search name, major, course, university or country',
    find_tab_all:'All',find_tab_match:'Match',find_tab_favs:'Favs',
    find_loading:'Loading students...',find_no_results:'No students found.',
    find_you_badge:'You',find_match_label:'Match',find_own_profile:'This is your profile',
    find_top_students:'Students',find_top_groups:'Groups',find_top_library:'Library',
    find_groups_search_ph:'Search groups...',find_loading_groups:'Loading groups...',
    find_groups_error:'Could not load groups.',find_no_groups:'No groups yet.',
    find_my_groups:'My Groups',find_discover_groups:'Discover',find_manage_group:'Manage',
    find_library_empty:'No courses yet. Check back soon!',library_resources_empty:'No resources yet. Check back soon!',
    library_courses_count:'courses',library_all_categories:'All categories',
    postRequestToJoin:'Request to Join',postWhoCanJoin:'Who can join your group?',
    rule_anyone:'Anyone',rule_country:'My Country',rule_university:'My University',rule_major:'My Courses',rule_request:'Request to Join',
    group_open:'Open Group',pending:'Pending',group_request_to_join:'Request to Join',
    group_who_can_join:'Who can join?',group_how_can_join:'How can they join?',group_direct_join:'Direct Join',
    role_owner:'Owner',role_admin:'Admin',role_member:'Member',group_make_admin:'Make Admin',group_remove_admin:'Remove Admin',
    group_remove_member:'Remove from Group',group_confirm_remove:'Remove this member from the group?',group_member_removed:'Member removed',
    group_block_member:'Block',group_unblock_member:'Unblock',group_confirm_block:'Block this person? They will remain a member but won\u2019t be able to write in the group.',group_member_blocked:'Member blocked',group_member_unblocked:'Member unblocked',group_blocked_generic:'❌ You can\u2019t join this group',group_blocked_write:'You are blocked in this group and cannot write.',
    group_exit:'Exit Group',group_confirm_exit:'Leave this group?',group_exited:'You left the group',
    group_who_can_invite:'Who can invite?',group_invite_owner_only:'Owner only',group_invite_admins_only:'Admins only',group_invite_owner_admins:'Owner/Admins',group_member_check:'Member',
    post_group_settings_hint:'You can change these anytime after creating the group, in Group Settings.',
    group_admin_added:'Made admin',group_admin_removed:'Admin removed',group_not_authorized:'❌ You’re not authorized to do that',group_created_by:'Created by',group_created_on:'Created on',group_edit_info:'Edit Group Information',
    group_resources:'Resources',group_resources_error:'Could not load resources.',group_resource_title_ph:'Title (e.g. Chapter 1 notes)',group_resource_link_ph:'Link (optional, e.g. Google Drive URL)',group_resource_file_label:'Document or file (optional)',group_resource_file:'Document',group_resource_title_required:'❌ A title is required',group_resource_link_or_file:'Add a link or upload a document.',group_resource_invalid_link:'The link must begin with http:// or https://',group_resource_upload_failed:'Document upload failed.',group_resource_add:'Add Resource',group_resources_empty:'No resources yet.',group_resource_added:'Resource added',
    group_search:'Search',group_search_ph:'Search messages...',
    group_notifications:'Notifications',group_mute:'Mute notifications',group_unmute:'Unmute notifications',group_muted:'🔕 Group muted',group_unmuted:'🔔 Notifications unmuted',
    group_share_invite:'Share / Invite',group_link_copied:'🔗 Link copied',
    group_report:'Report Group',group_report_prompt:'Why are you reporting this group?',group_report_sent:'Report sent',
    group_leave:'Leave Group',
    group_invite_not_eligible_title:'⚠️ Invitation not sent',group_invite_reason_country_short:'Other country',group_invite_reason_university_short:'Other university',group_invite_reason_major_short:'Different course',group_invite_reason_country_msg:'You can only invite students from your country.',group_invite_reason_university_msg:'You can only invite students from your university.',group_invite_reason_major_msg:'You can only invite students from your course/major.',group_view_only:'View only',
    group_settings:'Group Settings',group_info:'Group Info',group_settings_readonly:'Only the group owner can change these settings.',
    group_who_can_be_invited:'Who can be invited?',group_save_settings:'Save Settings',group_settings_saved:'Settings saved',
    group_delete:'Delete Group',group_confirm_delete:'Permanently delete this group? This cannot be undone.',
    group_deleted:'Group deleted',
    group_still_pending:'Your request is still pending',group_request_sent:'Join request sent. Waiting for approval.',
    group_request_sent_btn:'Request Sent',group_request_already_handled:'This request has already been handled',
    group_wants_to_join:'Wants to join',group_request_waiting:'Your request to join is waiting for approval.',
    group_request_was_accepted:'Your request to join {group} was accepted.',group_request_was_declined:'Your request to join {group} was declined.',group_request_accepted_sentence:"{requester}'s request to join {group} was accepted by {decider}.",group_request_declined_sentence:"{requester}'s request to join {group} was declined by {decider}.",
    group_request_again:'Request to Join',group_notif_label:'Group invitation',
    group_refused_country:'❌ This group is only for students from the same country',
    group_refused_university:'❌ This group is only for students from the same university',
    group_refused_major:'❌ This group is only for students in the same course',
    group_refused_generic:'❌ You’re not eligible to join this group',
    notif_join_request_title:'New request',notif_join_request_body:'wants to join',
    group_loading:'Loading...',group_no_pending:'No pending requests',
    accept:'Accept',decline:'Decline',group_member_added:'Member added',
    group_request_declined:'Request declined',group_pending_requests:'Pending Requests',
    group_members_label:'Members',group_invite_members:'Invite Members',group_invite:'Invite',
    group_already_member:'Already a member',group_invite_sent:'Invite sent to {name}',
    notif_group_invite_title:'Group Invite',notif_group_invite_body:'invited you to join',
    notif_request_accepted_title:'Request Accepted',notif_request_accepted_body:'Your request to join the group was accepted!',
    notif_request_declined_title:'Request Declined',notif_request_declined_body:'Your request to join the group was declined.',
    alerts_hint:'Information and shortcuts — actions are in Invitations & Updates.',invite_to_study:'Invite to Study',invite_another_course:'Invite for another course',invite_pending:'Invitation pending',invite_sent_btn:'Invite Sent',find_invites_updates:'Invitations & Updates',invite_not_authorized:'You cannot respond to this invitation.',invite_already_handled:'This invitation has already been handled.',
    invite_header_hint:'Pick one course for this invitation',invite_pick_course:'❌ Pick a course',
    invite_already_accepted:'You already study this course together',
    invite_card_study:'Study Invitation',invite_card_group:'Group Invitation',
    invite_state_accepted:'Accepted',invite_state_declined:'Declined',
    invite_line_study_pending:'invited you to study',invite_line_group_pending:'invited you to join {group}\'s group.',
    invite_line_sender_accepted:'accepted your invitation for {target}.',invite_line_sender_declined:'declined your invitation for {target}.',invite_line_received_accepted:'You accepted {person}’s invitation for {target}.',invite_line_received_declined:'You declined {person}’s invitation for {target}.',
    invite_line_you_accepted:'You accepted the invitation.',invite_line_you_declined:'You declined the invitation.',
    invite_line_you_joined:'You joined the group.',
    invite_again:'Invite Again',study_together_label:'Study Together',group_invite_to_join:'Invite to Join',
    invite_course_label:'Course (optional)',invite_type_label:'Study Type',
    invite_message_label:'Message (optional)',invite_message_ph:'Let’s study together...',
    invite_send:'Send Invitation',invite_sent:'Invitation sent',
    invite_already_pending:'An invitation is already pending',invite_not_found:'Invitation not found',
    invite_accepted:'Invitation accepted',invite_declined:'Invitation declined',
    notif_study_invite_title:'Study Invitation',
    notif_study_accepted_title:'Invitation Accepted',notif_study_accepted_body:'accepted your study invitation',
    notif_study_declined_title:'Invitation Declined',notif_study_declined_body:'declined your study invitation',
    post_title:'Create Post',post_as_label:'Post As:',postWhoCanSee:'Who can see your post?',postAnyone:'Anyone',postCountry:'Only my country',postUniversity:'Only my university',postMajorCourse:'Only my major/Course',
    post_individual:'Individual',post_study_group:'Study Group',
    post_group_name_label:'Group Name:',post_group_name_ph:'e.g. Python Coders...',post_group_name_required:'❌ Enter a group name',post_group_photo_label:'Group Photo (optional):',post_group_desc_label:'Group Description:',post_group_desc_ph:'What is this group about?',
    post_tags_label:'Subject Tags:',group_course_subject_label:'Group Course / Subject (optional):',post_message_label:'Your Message:',post_message_ph:'Write your study request...',subject_search_ph:'Search subjects or technologies...',
    post_submit:'Post to Feed',
    msgs_title:'Messages',msgs_tab_private:'Private',msgs_tab_groups:'Groups',msgs_no_groups:'No groups yet.',msgs_search_ph:'Search conversations...',file_open:'Open',msgs_no_convos:'No conversations yet.',
    me_title:'My Profile',me_account:'Account',me_disconnect:'Log out',me_edit_profile:'Edit Profile',
    me_full_name_ph:'Full Name',me_bio_ph:'Bio / About you...',me_select_country:'Select Country',
    me_university_ph:'University / School',me_course_ph:'Course / Major',me_year_ph:'Year of Study',
    me_languages_label:'Languages',me_languages_ph:'e.g. English, French...',
    me_skills_label:'Skills',me_skills_ph:'e.g. Python, Math...',
    me_here_to_label:'I am here to:',me_get_help:'Get Help',me_give_help:'Give Help',me_both:'Both',
    me_save:'Save',me_cancel:'Cancel',me_app_settings:'App Settings',
    me_toast_name_required:'❌ Name required',me_toast_saved:'Saved!',
    profile_title:'Profile',
    chat_search_ph:'Search messages...',chat_msg_ph:'Message...',
    chat_voice_hint:'Hold · slide up to lock · tap mic to send',
    media_camera:'Camera',media_image:'Image',media_video:'Video',media_music:'Music',media_drive:'Google Drive',
    media_document:'Document',media_poll:'Poll',media_event:'Event',media_location:'Location',media_link:'Link',
    time_active_while_ago:'Active a while ago',time_active_now:'Active just now',
    time_active_s:'Active {n}s ago',time_active_m:'Active {n} min ago',time_active_h:'Active {n} h ago',
    time_active_yesterday:'Active yesterday',time_active_d:'Active {n}d ago',time_active_week_ago:'Active over a week ago',
    msg_seen:'Seen',
    prompt_poll_question:'Poll question:',prompt_event_details:'Event details:',
    prompt_location:'Location:',prompt_enter_url:'Enter URL:',
    group_member:'member',group_members:'members',group_not_found:'Group not found',group_unavailable:'The group is temporarily unavailable. Check your connection and try again.',group_name_default:'Group',
    st_new_title:'New status',st_publish:'Post',st_photo_label:'Photo (optional)',st_add_photo:'Add a photo',
    st_photo_hint:'Notes, study desk, selfie...',st_category_label:'Category',st_required_unless_photo:'(required unless you add a photo)',stWhoCanSee:'Who can see your status?',stAnyone:'Anyone',stCountry:'Only my country',stUniversity:'Only my university',stMajorCourse:'Only my major/Course',st_not_available:'❌ This status is not available to you',
    st_subject_label:'Subject (optional)',st_link_group_label:'Link a group (optional)',st_message_label:'Message',
    st_msg_placeholder:'Free to study now, who wants to join?',st_preview_label:'Preview',
    st_expiry_note:'⏱ Your status disappears automatically after 24h',st_reply_placeholder:'Reply...',
    st_cat_dispo:'Available',st_cat_revision:'Studying',st_cat_aide:'Need help',st_cat_givehelp:'Give help',st_cat_session:'In session',
    st_cat_pause:'Break',st_cat_objectif:'Goal reached',st_menu_seenby:'Seen by',st_menu_share:'Share',st_menu_save:'Save',
    st_menu_delete:'Delete',st_menu_forward:'Forward',st_menu_message:'Message',st_menu_viewprofile:'View profile',
    st_menu_notif:'Notifications',st_menu_hide:'Hide',st_menu_report:'Report',st_seen_none:'No views yet',st_seen_count:'Seen by',
    st_toast_published:'Status posted',st_toast_expired:'❌ Status expired',st_toast_deleted:'Status deleted',
    st_toast_notif_on:'Notifications turned on',st_toast_hidden:'Hidden',st_toast_reported:'Report sent',
    st_toast_choose_category:'❌ Choose a category',st_toast_write_message:'❌ Write a message',st_preview_empty:'Choose a category, or add a photo, to see the preview',st_preview_photo:'Photo',st_toast_photo_uploading:'❌ Photo uploading, please wait',
    st_toast_complete_profile:'❌ Complete your profile first',st_toast_no_self_reply:"You can't reply to yourself",st_toast_msg_sent:'Message sent',st_toast_audio_sent:'Voice sent',
    st_you:'You',st_status:'Status',st_time_ago_min:'{n} min ago',st_time_ago_hour:'{n} h ago',st_time_remaining:'disappears in {n} h',st_join_prefix:'Join ',st_confirm_delete:'Delete your status?',
    st_confirm_notif:'You will be notified when {name} adds a new status.',
    st_confirm_hide:"{name}'s statuses will no longer appear in your updates."
  }
};
let appLang=localStorage.getItem('appLang')||'fr';
function t(key){return I18N[appLang]?.[key]||I18N.fr[key]||key;}
const STATUS_I18N_KEYS={dispo:'st_cat_dispo',revision:'st_cat_revision',aide:'st_cat_aide',givehelp:'st_cat_givehelp',session:'st_cat_session',pause:'st_cat_pause',objectif:'st_cat_objectif'};
function catLabel(key){return t(STATUS_I18N_KEYS[key])||CATS[key]?.label||key;}
function applyTranslations(){
  document.querySelectorAll('[data-i18n]').forEach(node=>{node.textContent=t(node.getAttribute('data-i18n'));});
  if(curStatusUid){const su=allUsers.find(x=>x.uid===curStatusUid),ssp=activeStatusOf(su);if(ssp?.linkedGroupId&&el('stVJoinGroupLabel'))el('stVJoinGroupLabel').textContent=t('st_join_prefix')+(ssp.linkedGroupName||'');}
  document.querySelectorAll('[data-i18n-ph]').forEach(node=>{node.placeholder=t(node.getAttribute('data-i18n-ph'));});
  document.querySelectorAll('[data-i18n-aria]').forEach(node=>{node.setAttribute('aria-label',t(node.getAttribute('data-i18n-aria')));});
  const langBtn=document.getElementById('langBtn');if(langBtn)langBtn.textContent=appLang.toUpperCase();
  document.querySelectorAll('#stCatGrid .stCatCard .nm').forEach((node,index)=>{const key=Object.keys(CATS)[index];if(key)node.textContent=catLabel(key);});
  if(el('postSubjectCats'))renderSubjectPicker('post');
  if(el('statusSubjectCats'))renderSubjectPicker('status');
  if(document.getElementById('statusCreate')?.style.display==='flex'){updateStatusPreview();}
}
function toggleLang(){
  appLang=appLang==='fr'?'en':'fr';
  localStorage.setItem('appLang',appLang);
  applyTranslations();
  if(typeof updateChatSub==='function'&&curChat)updateChatSub();
  if(typeof renderGroupPresence==='function'&&curGrp)renderGroupPresence();
  renderStatusBar();
  if(typeof updatePC==='function'&&MP)updatePC();
  if(typeof renderHome==='function'&&Array.isArray(cachedPosts)&&cachedPosts.length&&el('Phome')?.style.display!=='none')renderHome(cachedPosts,_feedShown);
  if(el('Pfind')?.style.display!=='none'){
    if(findTop==='students')renderFind(el('findQ')?.value||'');
    else if(findTop==='groups')renderFindGroups(el('findGQ')?.value||'');
    else if(findTop==='library')renderLibraryView();
  }
  if(curStatusUid&&document.getElementById('statusView')?.style.display==='flex')viewStatus(curStatusUid);
}

// ── GROUP MANAGEMENT (owner) ──
let curManageGroupId=null;
function isGroupOwner(g,uid){return g.ownerUid===uid||g.creatorUid===uid;}
function isGroupAdmin(g,uid){return isGroupOwner(g,uid)||(g.admins||[]).includes(uid);}
function canInviteToGroup(g,uid){
  const owner=isGroupOwner(g,uid),admin=(g.admins||[]).includes(uid);
  const mode=g.whoCanInvite||'owner_admins';
  if(mode==='owner')return owner;
  if(mode==='admins')return admin;
  return owner||admin; // owner_admins
}
function groupInviteEligibility(g,invitee){
  const rule=g.whoCanBeInvited||'anyone';
  if(rule==='country'&&(invitee.country||'')!==g.creatorCountry)return{eligible:false,reason:'country'};
  if(rule==='university'&&(invitee.uni||'')!==g.creatorUni)return{eligible:false,reason:'university'};
  if(rule==='major'&&(invitee.course||'')!==g.creatorCourse)return{eligible:false,reason:'major'};
  return{eligible:true,reason:null};
}
let manageHighlightUid='';
async function openManageGroup(postId,highlightUid=''){
  curManageGroupId=postId;
  manageHighlightUid=highlightUid||'';
  pushModalState();
  el('groupManageView').style.display='flex';
  el('gmTitle').textContent=t('group_loading');
  el('gmInfoBox').innerHTML='';el('gmPending').innerHTML='';el('gmMembers').innerHTML='';
  let gs;
  try{gs=await fetchDocWithRetry(db.collection('groups').doc(postId));}catch(e){showToast(t('group_unavailable'));closeGroupManage();return;}
  if(!gs.exists){showToast(t('group_not_found'));closeGroupManage();return;}
  const g=gs.data();
  if(manageHighlightUid&&!allUsers.some(u=>u.uid===manageHighlightUid)){
    try{const hs=await db.collection('users').doc(manageHighlightUid).get();if(hs.exists)allUsers.push({...hs.data(),uid:hs.id});}catch(e){}
  }
  const viewerIsOwner=isGroupOwner(g,CU.uid);
  const viewerIsAdmin=isGroupAdmin(g,CU.uid);
  const viewerCanDecide=canInviteToGroup(g,CU.uid);
  el('gmTitle').innerHTML=(g.photo?'<img src="'+g.photo+'" style="width:28px;height:28px;border-radius:50%;object-fit:cover;vertical-align:middle;">':ic('house','1em','#e67e22'))+' '+esc(g.name||'');
  const pendingIds=g.pendingRequests||[];
  const memberIds=g.members||[];
  const ownerIds=memberIds.filter(uid=>isGroupOwner(g,uid));
  const adminIds=memberIds.filter(uid=>!isGroupOwner(g,uid)&&(g.admins||[]).includes(uid));
  const regularIds=memberIds.filter(uid=>!ownerIds.includes(uid)&&!adminIds.includes(uid));
  const creator=allUsers.find(u=>u.uid===(g.ownerUid||g.creatorUid))||{};
  const creatorAv=creator.photo?`<img src="${creator.photo}" style="width:100%;height:100%;object-fit:cover;">`:esc((creator.name||'?')[0]||'?').toUpperCase();
  const createdDate=g.createdAt?.toDate?g.createdAt.toDate():null;
  const createdStr=createdDate?createdDate.toLocaleString(appLang==='fr'?'fr-FR':'en-US',{dateStyle:'medium',timeStyle:'short'}):'—';
  el('gmInfoBox').innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
      <div style="width:16px;height:16px;border-radius:50%;background:#dbe2f0;overflow:hidden;flex-shrink:0;font-size:9px;display:flex;align-items:center;justify-content:center;">${creatorAv}</div>
      <span style="font-size:12px;color:var(--sub);">${t('group_created_by')}: <b style="color:var(--txt);">${esc(creator.name||'—')}</b></span>
    </div>
    <p style="font-size:12px;color:var(--sub);margin:2px 0;">${ic('calendar','1em')} ${t('group_created_on')}: ${createdStr}</p>
    <p style="font-size:12px;color:var(--sub);margin:6px 0 0;">${ic('users','1em')} ${t('group_members_label')}: <b style="color:var(--txt);">${memberIds.length}</b> · ${ic('crown','1em','#e67e22')} ${t('role_owner')}: <b style="color:var(--txt);">${ownerIds.length}</b> · ${ic('shield','1em')} ${t('role_admin')}: <b style="color:var(--txt);">${adminIds.length}</b> · ${ic('user','1em')} ${t('role_member')}: <b style="color:var(--txt);">${regularIds.length}</b></p>
    ${g.description?`<p style="font-size:13px;margin-top:10px;">${esc(g.description)}</p>`:''}
  `;
  const pendingSection=el('gmPending').closest?el('gmPending').parentElement:null;
  if(!viewerCanDecide){
    el('gmPending').innerHTML=`<p style="font-size:12px;color:var(--sub);">${t('group_view_only')}</p>`;
  }else if(!pendingIds.length){
    el('gmPending').innerHTML=`<p style="font-size:12px;color:var(--sub);">${t('group_no_pending')}</p>`;
  }else{
    el('gmPending').innerHTML=pendingIds.map(uid=>{
      const u=allUsers.find(x=>x.uid===uid);
      const av=u?.photo?`<img src="${u.photo}" style="width:100%;height:100%;object-fit:cover;">`:esc((u?.name||'?')[0]||'?').toUpperCase();
      return `<div class="card inviteCard" style="display:flex;align-items:flex-start;gap:10px;padding:12px 10px;border-left:3px solid #7b2ff7;">
        <div onclick="openProfile('${uid}')" style="width:38px;height:38px;border-radius:50%;background:#dbe2f0;display:flex;align-items:center;justify-content:center;font-weight:700;overflow:hidden;flex-shrink:0;cursor:pointer;">${av}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:10.5px;font-weight:800;color:#7b2ff7;text-transform:uppercase;letter-spacing:.03em;">${t('group_notif_label')}</div>
          <span style="display:block;font-size:11.5px;margin-top:3px;"><b onclick="openProfile('${uid}')" style="color:var(--txt);cursor:pointer;">${esc(u?.name||'Utilisateur')}</b> ${t('group_wants_to_join')} <b>${appLang==='fr'?'le groupe ':''}${esc(g.name||'the group')}${appLang==='fr'?'':"'s group"}</b>.</span>
        </div>
        <button class="btn inv" style="width:auto;padding:8px 12px;font-size:12px;background:#7b2ff7;color:#fff;" onclick="respondGroupRequest('${uid}',true)">${t('accept')}</button>
        <button class="btn r" style="width:auto;padding:8px 12px;font-size:12px;background:#e74c3c;color:#fff;" onclick="respondGroupRequest('${uid}',false)">${t('decline')}</button>
      </div>`;
    }).join('');
  }
  function rowHtml(uid){
    const u=allUsers.find(x=>x.uid===uid);
    const av=u?.photo?`<img src="${u.photo}" style="width:100%;height:100%;object-fit:cover;">`:esc((u?.name||'?')[0]||'?').toUpperCase();
    const uOwner=isGroupOwner(g,uid),uAdmin=!uOwner&&(g.admins||[]).includes(uid);
    const mgmt='';
    return `<div class="card" style="display:flex;align-items:center;gap:10px;padding:10px;flex-wrap:wrap;">
      <div onclick="openProfile('${uid}')" style="width:34px;height:34px;border-radius:50%;background:#dbe2f0;display:flex;align-items:center;justify-content:center;font-weight:700;overflow:hidden;flex-shrink:0;cursor:pointer;">${av}</div>
      <span onclick="openProfile('${uid}')" style="font-size:13px;flex:1;cursor:pointer;">${esc(u?.name||'Utilisateur')}</span>
      ${mgmt?`<div style="display:flex;gap:5px;flex-wrap:wrap;width:100%;justify-content:flex-end;margin-top:4px;">${mgmt}</div>`:''}
    </div>`;
  }
  const acceptedUser=manageHighlightUid&&memberIds.includes(manageHighlightUid)?allUsers.find(u=>u.uid===manageHighlightUid):null;
  const acceptedAv=acceptedUser?.photo?`<img src="${acceptedUser.photo}" style="width:100%;height:100%;object-fit:cover;">`:esc((acceptedUser?.name||'?')[0]||'?').toUpperCase();
  const acceptedHighlight=acceptedUser?`<div class="card manageAcceptedMember" style="display:flex;align-items:center;gap:10px;padding:11px 10px;border-left:4px solid var(--btnB);background:var(--btnB);color:#fff;margin-bottom:14px;">
    <div style="width:42px;height:42px;border-radius:50%;background:#dbe2f0;display:flex;align-items:center;justify-content:center;font-weight:800;overflow:hidden;flex-shrink:0;">${acceptedAv}</div>
    <div style="min-width:0;"><div style="font-size:10.5px;font-weight:800;color:#fff;text-transform:uppercase;letter-spacing:.03em;">${appLang==='fr'?'Membre accepté':'Accepted member'}</div><b style="font-size:14px;color:#fff;">${esc(cleanDisplayName(acceptedUser.name||'Member'))}</b></div>
  </div>`:'';
  window._gmCtx={g,viewerIsOwner,viewerIsAdmin};
  const gmActions=viewerIsAdmin?`<div style="display:flex;gap:8px;margin:16px 0 0;">`
    +(viewerIsOwner?`<button class="btn" style="flex:1;width:auto;margin:0;padding:12px 6px;font-size:13px;" onclick="openMemberPicker('admin')">${t('group_make_admin')}</button>`:'')
    +`<button class="btn gm-gray" style="flex:1;width:auto;margin:0;padding:12px 6px;font-size:13px;" onclick="openMemberPicker('remove')">${t('group_remove_member')}</button>`
    +`<button class="btn gm-gray" style="flex:1;width:auto;margin:0;padding:12px 6px;font-size:13px;" onclick="openMemberPicker('block')">${t('group_block_member')}</button></div>`:'';
  el('gmMembers').innerHTML=acceptedHighlight+gmActions+[
    ownerIds.length?`<p style="font-weight:bold;font-size:13px;margin:18px 0 8px;">${ic('crown','1em','#e67e22')} ${t('role_owner')} (${ownerIds.length})</p>${ownerIds.map(rowHtml).join('')}`:'',
    adminIds.length?`<p style="font-weight:bold;font-size:13px;margin:18px 0 8px;">${ic('shield','1em')} ${t('role_admin')} (${adminIds.length})</p>${adminIds.map(rowHtml).join('')}`:'',
    regularIds.length?`<p style="font-weight:bold;font-size:13px;margin:18px 0 8px;">${ic('user','1em')} ${t('role_member')} (${regularIds.length})</p>${regularIds.map(rowHtml).join('')}`:''
  ].join('');
  el('gmInviteBtn').style.display=canInviteToGroup(g,CU.uid)?'block':'none';
  el('gmEditBtn').style.display=viewerIsOwner?'block':'none';
  el('gmSettingsBtn').style.display=viewerIsOwner?'block':'none';
  el('gmExitBtn').style.display=(!viewerIsOwner&&memberIds.includes(CU.uid))?'block':'none';
}
function openEditGroupInfo(){
  if(!curManageGroupId)return;
  db.collection('groups').doc(curManageGroupId).get().then(gs=>{
    const g=gs.data()||{};
    el('giName').value=g.name||'';
    el('giDesc').value=g.description||'';
    el('giPhotoPreview').innerHTML=g.photo?`<img src="${g.photo}" style="width:100%;height:100%;object-fit:cover;">`:ic('house','22px','#e67e22');
    giPhotoDataUrl=null;
    el('groupEditInfoView').style.display='flex';
    pushModalState();
  });
}
function closeEditGroupInfo(){el('groupEditInfoView').style.display='none';consumeModalState();}
let giPhotoDataUrl=null;
function previewEditGroupPhoto(input){
  const file=input.files&&input.files[0];
  if(!file)return;
  giPhotoDataUrl=file;
  const reader=new FileReader();
  reader.onload=()=>{el('giPhotoPreview').innerHTML=`<img src="${reader.result}" style="width:100%;height:100%;object-fit:cover;">`;};
  reader.readAsDataURL(file);
}
async function saveGroupInfo(){
  if(!curManageGroupId)return;
  const name=v('giName');
  if(!name)return alert('Enter group name');
  showOv(true);
  try{
    const gs=await db.collection('groups').doc(curManageGroupId).get();
    if(!isGroupOwner(gs.data()||{},CU.uid)){showOv(false);return showToast(t('group_not_authorized'));}
    const update={name,description:v('giDesc')};
    if(giPhotoDataUrl){const url=await uploadCloud(giPhotoDataUrl,'image');if(url)update.photo=url;}
    await db.collection('groups').doc(curManageGroupId).update(update);
    await db.collection('posts').doc(curManageGroupId).update({groupName:update.name,groupPhoto:update.photo||undefined}).catch(()=>{});
    showToast(t('group_settings_saved'));
    closeEditGroupInfo();
    openManageGroup(curManageGroupId);
  }catch(e){showToast('❌ '+e.message);}
  showOv(false);
}
function closeMemberPicker(){document.getElementById('gmPicker')?.remove();}
function openMemberPicker(kind){
  const c=window._gmCtx;if(!c||!CU)return;
  const {g,viewerIsOwner,viewerIsAdmin}=c;
  closeMemberPicker();
  let ids=(g.members||[]).filter(uid=>!isGroupOwner(g,uid)&&uid!==CU.uid);
  // A non-owner admin cannot act on other admins.
  if(kind!=='admin')ids=ids.filter(uid=>!(viewerIsAdmin&&!viewerIsOwner&&(g.admins||[]).includes(uid)));
  const title=kind==='admin'?t('group_make_admin'):kind==='remove'?t('group_remove_member'):t('group_block_member');
  const rows=ids.map(uid=>{
    const u=allUsers.find(x=>x.uid===uid)||{};
    const av=u.photo?`<img src="${u.photo}" style="width:100%;height:100%;object-fit:cover;">`:esc((u.name||'?')[0]||'?').toUpperCase();
    const isAdm=(g.admins||[]).includes(uid),isBlk=(g.blockedUsers||[]).includes(uid);
    const hint=kind==='admin'?(isAdm?t('group_remove_admin'):''):kind==='block'?(isBlk?t('group_unblock_member'):''):'';
    return `<div onclick="memberPickerPick('${kind}','${uid}')" style="display:flex;align-items:center;gap:10px;padding:10px 6px;border-bottom:1px solid var(--brd);cursor:pointer;">
      <div style="width:36px;height:36px;border-radius:50%;background:#dbe2f0;color:#0A3C6D;display:flex;align-items:center;justify-content:center;font-weight:700;overflow:hidden;flex-shrink:0;">${av}</div>
      <span style="flex:1;font-size:14px;">${esc(u.name||'Utilisateur')}</span>
      ${hint?`<span style="font-size:11px;color:var(--sub);">${esc(hint)}</span>`:''}
    </div>`;
  }).join('');
  const box=document.createElement('div');
  box.id='gmPicker';
  box.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;';
  box.onclick=e=>{if(e.target===box)closeMemberPicker();};
  box.innerHTML=`<div style="background:var(--card,#fff);color:var(--txt,#111);border-radius:14px;width:100%;max-width:420px;max-height:75vh;display:flex;flex-direction:column;overflow:hidden;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--brd);"><b style="font-size:15px;">${esc(title)}</b>
      <button onclick="closeMemberPicker()" style="background:none;border:none;color:inherit;cursor:pointer;padding:2px;" aria-label="Close"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <div style="overflow-y:auto;padding:4px 14px 10px;">${rows||`<p style="color:var(--sub);font-size:13px;padding:16px 4px;">—</p>`}</div></div>`;
  document.body.appendChild(box);
}
function memberPickerPick(kind,uid){
  const c=window._gmCtx;closeMemberPicker();if(!c)return;
  const g=c.g;
  if(kind==='admin')toggleGroupAdmin(uid,!(g.admins||[]).includes(uid));
  else if(kind==='remove')removeGroupMember(uid);
  else (g.blockedUsers||[]).includes(uid)?unblockGroupMember(uid):blockGroupMember(uid);
}
async function toggleGroupAdmin(uid,makeAdmin){
  if(!curManageGroupId)return;
  try{
    await db.collection('groups').doc(curManageGroupId).update({
      admins:makeAdmin?firebase.firestore.FieldValue.arrayUnion(uid):firebase.firestore.FieldValue.arrayRemove(uid)
    });
    showToast(makeAdmin?t('group_admin_added'):t('group_admin_removed'));
    openManageGroup(curManageGroupId);
  }catch(e){showToast('❌ '+e.message);}
}
async function notifyGroupMembership(uid,group,action){
  let target=allUsers.find(u=>u.uid===uid)||{};
  if(!target.name){try{const snap=await db.collection('users').doc(uid).get();if(snap.exists){target={...snap.data(),uid};allUsers.push(target);}}catch(e){}}
  await db.collection('notifications').add({
    toUid:uid,kind:'groupMembership',action,groupId:curManageGroupId,groupName:group.name||'',
    actorUid:CU.uid,actorName:cleanDisplayName(MP?.name||CU.displayName||'Admin'),
    targetName:cleanDisplayName(target.name||'Student'),read:false,
    createdAt:firebase.firestore.FieldValue.serverTimestamp()
  });
}
async function removeGroupMember(uid){
  if(!curManageGroupId)return;
  if(!confirm(t('group_confirm_remove')))return;
  try{
    const gid=curManageGroupId,gs=await db.collection('groups').doc(gid).get(),g=gs.data()||{};
    await db.collection('groups').doc(gid).update({
      members:firebase.firestore.FieldValue.arrayRemove(uid),
      admins:firebase.firestore.FieldValue.arrayRemove(uid)
    });
    await notifyGroupMembership(uid,g,'removed');
    showToast(t('group_member_removed'));
    openManageGroup(gid);
  }catch(e){showToast('❌ '+e.message);}
}
async function blockGroupMember(uid){
  if(!curManageGroupId)return;
  if(!confirm(t('group_confirm_block')))return;
  try{
    const gid=curManageGroupId,gs=await db.collection('groups').doc(gid).get(),g=gs.data()||{};
    await db.collection('groups').doc(gid).update({blockedUsers:firebase.firestore.FieldValue.arrayUnion(uid)});
    await notifyGroupMembership(uid,g,'blocked');
    showToast(t('group_member_blocked'));
    openManageGroup(gid,uid);
  }catch(e){showToast('❌ '+e.message);}
}
async function unblockGroupMember(uid){
  if(!curManageGroupId)return;
  try{
    const gid=curManageGroupId,gs=await db.collection('groups').doc(gid).get(),g=gs.data()||{};
    await db.collection('groups').doc(gid).update({blockedUsers:firebase.firestore.FieldValue.arrayRemove(uid)});
    await notifyGroupMembership(uid,g,'unblocked');
    showToast(t('group_member_unblocked'));
    openManageGroup(gid,uid);
  }catch(e){showToast('❌ '+e.message);}
}
function toggleGroupChatMenu(){
  const m=el('groupChatMenu');
  const willOpen=m.style.display!=='block';
  if(willOpen){
    const isOwner=curGrp&&curGrp.ownerUid===CU?.uid;
    el('gcmExitBtn').style.display=isOwner?'none':'block';
    el('gcmSettingsBtn').style.display=isOwner?'block':'none';
    if(curGrp&&CU){
      db.collection('users').doc(CU.uid).get().then(us=>{
        const muted=((us.data()||{}).mutedGroups||[]).includes(curGrp.id);
        el('gcmMuteBtn').innerHTML=muted?(ic('bell','1.1em')+' '+t('group_unmute')):(ic('bell-off','1.1em')+' '+t('group_mute'));
      }).catch(()=>{});
    }
  }
  m.style.display=willOpen?'block':'none';
}
function closeGroupChatMenu(){const m=el('groupChatMenu');if(m)m.style.display='none';}
function safeGroupResourceUrl(value){
  if(!value)return'';
  try{const url=new URL(value);return['http:','https:'].includes(url.protocol)?url.href:'';}catch(e){return'';}
}
async function openGroupResources(groupId){
  el('groupResourcesView').style.display='flex';
  pushModalState();
  el('resList').innerHTML=`<p style="text-align:center;color:#888;">${t('group_loading')}</p>`;
  try{
    const snap=await db.collection('groups').doc(groupId).collection('resources').orderBy('createdAt','desc').limit(100).get();
    if(!snap.docs.length){el('resList').innerHTML=`<p style="text-align:center;color:#888;padding:16px;">${t('group_resources_empty')}</p>`;return;}
    el('resList').innerHTML=snap.docs.map(d=>{
      const r=d.data();
      const author=allUsers.find(u=>u.uid===r.uid);
      const link=safeGroupResourceUrl(r.link);
      const fileUrl=safeGroupResourceUrl(r.fileUrl);
      return `<div class="card" style="padding:12px;">
        <b style="font-size:14px;display:inline-flex;align-items:center;gap:6px;">${ic('paperclip','1.1em')} ${esc(r.title||'')}</b>
        ${link?`<p style="font-size:12px;margin:4px 0;word-break:break-all;"><a href="${esc(link)}" target="_blank" rel="noopener noreferrer" style="color:var(--btnB);">${esc(link)}</a></p>`:''}
        ${fileUrl?`<p style="font-size:12px;margin:4px 0;word-break:break-all;"><a href="${esc(fileUrl)}" target="_blank" rel="noopener noreferrer" style="color:var(--btnB);display:inline-flex;align-items:center;gap:6px;">${ic('file','1.1em')} ${esc(r.fileName||t('group_resource_file'))}</a></p>`:''}
        <p style="font-size:11px;color:var(--sub);margin-top:4px;">${t('group_created_by')}: ${esc(author?.name||'?')}</p>
      </div>`;
    }).join('');
  }catch(e){el('resList').innerHTML=`<p style="text-align:center;color:#888;">${t('group_resources_error')}</p>`;}
}
function closeGroupResources(){el('groupResourcesView').style.display='none';consumeModalState();}
async function addGroupResource(){
  if(!curGrp||!CU)return;
  const title=v('resTitle');
  if(!title)return showToast(t('group_resource_title_required'));
  const rawLink=v('resLink');
  const link=safeGroupResourceUrl(rawLink);
  const file=el('resFile')?.files?.[0]||null;
  if(rawLink&&!link)return showToast(t('group_resource_invalid_link'));
  if(!link&&!file)return showToast(t('group_resource_link_or_file'));
  showOv(true);
  try{
    let uploaded=null;
    if(file){
      uploaded=await uploadDocument(file);
      if(!uploaded?.url)throw new Error(uploadToFirebaseStorage.lastError||t('group_resource_upload_failed'));
    }
    await db.collection('groups').doc(curGrp.id).collection('resources').add({
      title,link:link||'',fileUrl:uploaded?.url||'',fileName:file?.name||'',fileType:file?.type||'',
      uid:CU.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp()
    });
    el('resTitle').value='';el('resLink').value='';if(el('resFile'))el('resFile').value='';
    showToast(t('group_resource_added'));
    openGroupResources(curGrp.id);
  }catch(e){showToast('❌ '+e.message);}
  finally{showOv(false);}
}
function openGroupSearch(){
  const bar=el('groupSearchBar');
  bar.style.display=bar.style.display==='none'?'block':'none';
  if(bar.style.display==='block')el('groupSearchQ')?.focus();else filterGroupMessages('');
}
function filterGroupMessages(q){
  const s=(q||'').toLowerCase();
  document.querySelectorAll('#grpB .bbl').forEach(b=>{
    const text=(b.textContent||'').toLowerCase();
    b.style.display=(!s||text.includes(s))?'':'none';
  });
}
async function toggleGroupMute(){
  if(!curGrp||!CU)return;
  try{
    const uref=db.collection('users').doc(CU.uid);
    const us=await uref.get();
    const muted=(us.data()||{}).mutedGroups||[];
    const isMuted=muted.includes(curGrp.id);
    await uref.update({mutedGroups:isMuted?firebase.firestore.FieldValue.arrayRemove(curGrp.id):firebase.firestore.FieldValue.arrayUnion(curGrp.id)});
    showToast(isMuted?t('group_unmuted'):t('group_muted'));
  }catch(e){showToast('❌ '+e.message);}
}
function shareGroupLink(){
  if(!curGrp)return;
  const url=`${location.origin}${location.pathname}?joinGroup=${curGrp.id}`;
  if(navigator.share){navigator.share({title:curGrp.name,url}).catch(()=>{});return;}
  if(navigator.clipboard?.writeText){navigator.clipboard.writeText(url).then(()=>showToast(t('group_link_copied'))).catch(()=>prompt(t('group_share_invite'),url));}
  else prompt(t('group_share_invite'),url);
}
async function reportGroup(){
  if(!curGrp||!CU)return;
  const reason=prompt(t('group_report_prompt'));
  if(!reason)return;
  try{
    await db.collection('reports').add({type:'group',groupId:curGrp.id,groupName:curGrp.name||'',reason,reporterUid:CU.uid,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
    showToast(t('group_report_sent'));
  }catch(e){showToast('❌ '+e.message);}
}
function handleJoinGroupDeepLink(){
  try{
    const params=new URLSearchParams(location.search);
    const gid=params.get('joinGroup');
    if(!gid)return;
    history.replaceState({},document.title,location.pathname);
    db.collection('groups').doc(gid).get().then(gs=>{
      if(!gs.exists)return;
      handleGroupAccess(gid,gs.data().name||'Group');
    });
  }catch(e){}
}
function quickExitGroup(){
  if(!curGrp)return;
  curManageGroupId=curGrp.id;
  exitGroup();
}
async function exitGroup(){
  if(!curManageGroupId)return;
  if(!confirm(t('group_confirm_exit')))return;
  try{
    await db.collection('groups').doc(curManageGroupId).update({
      members:firebase.firestore.FieldValue.arrayRemove(CU.uid),
      admins:firebase.firestore.FieldValue.arrayRemove(CU.uid)
    });
    showToast(t('group_exited'));
    closeGroupManage();
    closeGroup();
    if(findTop==='groups')renderFindGroups(el('findGQ')?.value||'');
  }catch(e){showToast('❌ '+e.message);}
}
function closeGroupManage(){el('groupManageView').style.display='none';curManageGroupId=null;manageHighlightUid='';consumeModalState();}
async function respondGroupRequest(uid,accept,groupId){
  const gid=groupId||curManageGroupId;
  if(!gid)return;
  const gref=db.collection('groups').doc(gid);
  let requesterProfile={};
  try{const ps=await db.collection('users').doc(uid).get();requesterProfile=ps.data()||{};}catch(e){}
  try{
    let result=null;
    await db.runTransaction(async tx=>{
      const gchk=await tx.get(gref);
      if(!gchk.exists)throw new Error(t('group_not_found'));
      const g=gchk.data()||{};
      const mode=g.whoCanInvite||'owner_admins';
      const owner=isGroupOwner(g,CU.uid),admin=(g.admins||[]).includes(CU.uid);
      const allowed=mode==='owner'?owner:mode==='admins'?admin:(owner||admin);
      if(!allowed)throw new Error(t('group_not_authorized'));
      if(!(g.pendingRequests||[]).includes(uid))throw new Error(t('group_request_already_handled'));
      const requestRef=db.collection('notifications').doc(`joinreq_${gid}_${uid}_${CU.uid}`);
      const requestSnap=await tx.get(requestRef);
      const requestData=requestSnap.data()||{};
      const requesterName=requestData.requesterName||requesterProfile.name||'Student';
      const requesterPhoto=requestData.requesterPhoto||requesterProfile.photo||'';
      const deciderName=MP?.name||CU.displayName||t('role_admin');
      const recipients=[...new Set([g.ownerUid||g.creatorUid,...(g.admins||[])])].filter(r=>{
        const rOwner=isGroupOwner(g,r),rAdmin=(g.admins||[]).includes(r);
        return mode==='owner'?rOwner:mode==='admins'?rAdmin:(rOwner||rAdmin);
      });
      tx.update(gref,accept
        ?{members:firebase.firestore.FieldValue.arrayUnion(uid),pendingRequests:firebase.firestore.FieldValue.arrayRemove(uid)}
        :{pendingRequests:firebase.firestore.FieldValue.arrayRemove(uid)});
      recipients.forEach(r=>tx.set(db.collection('notifications').doc(`joinreq_${gid}_${uid}_${r}`),{
        toUid:r,kind:'groupJoinRequest',groupId:gid,groupName:g.name||'',courseSubject:g.courseSubject||requestData.courseSubject||'',requesterUid:uid,requesterName,requesterPhoto,
        state:accept?'accepted':'declined',handledByUid:CU.uid,handledByName:deciderName,read:false,
        createdAt:firebase.firestore.FieldValue.serverTimestamp(),respondedAt:firebase.firestore.FieldValue.serverTimestamp()
      }));
      tx.set(db.collection('notifications').doc(`joinstatus_${gid}_${uid}`),{
        toUid:uid,kind:'groupJoinStatus',groupId:gid,groupName:g.name||'',courseSubject:g.courseSubject||requestData.courseSubject||'',state:accept?'accepted':'declined',read:false,
        handledByUid:CU.uid,handledByName:deciderName,createdAt:firebase.firestore.FieldValue.serverTimestamp()
      });
      result={groupName:g.name||'',deciderName};
    });
    showToast(accept?t('group_member_added'):t('group_request_declined'));
    if(curManageGroupId===gid)openManageGroup(gid);
  }catch(e){showToast('❌ '+e.message);}
}
// ── GROUP SETTINGS (owner edits, admins view) ──
async function openGroupSettings(){
  if(!curManageGroupId)return;
  pushModalState();
  el('groupSettingsView').style.display='flex';
  let gs;
  try{gs=await fetchDocWithRetry(db.collection('groups').doc(curManageGroupId));}catch(e){showToast(t('group_unavailable'));closeGroupSettings();return;}
  if(!gs.exists){showToast(t('group_not_found'));closeGroupSettings();return;}
  const g=gs.data();
  const{whoCanJoin,howCanJoin}=normalizeGroupRules(g);
  el('gsWhoCanJoin').value=whoCanJoin;
  el('gsHowCanJoin').value=howCanJoin;
  el('gsWhoCanInvite').value=g.whoCanInvite||'owner_admins';
  el('gsWhoCanBeInvited').value=g.whoCanBeInvited||'anyone';
  const viewerIsOwner=isGroupOwner(g,CU.uid);
  ['gsWhoCanJoin','gsHowCanJoin','gsWhoCanInvite','gsWhoCanBeInvited'].forEach(id=>el(id).disabled=!viewerIsOwner);
  el('gsReadOnlyNote').style.display=viewerIsOwner?'none':'block';
  el('gsSaveBtn').style.display=viewerIsOwner?'block':'none';
  el('gsDeleteBtn').style.display=viewerIsOwner?'block':'none';
}
function closeGroupSettings(){el('groupSettingsView').style.display='none';consumeModalState();}
async function saveGroupSettings(){
  if(!curManageGroupId)return;
  try{
    const gs=await db.collection('groups').doc(curManageGroupId).get();
    if(!isGroupOwner(gs.data()||{},CU.uid))return showToast(t('group_not_authorized'));
    const whoCanJoin=el('gsWhoCanJoin').value,howCanJoin=el('gsHowCanJoin').value,whoCanInvite=el('gsWhoCanInvite').value,whoCanBeInvited=el('gsWhoCanBeInvited').value;
    await db.collection('groups').doc(curManageGroupId).update({whoCanJoin,howCanJoin,whoCanInvite,whoCanBeInvited});
    // Mirror the join rules onto the linked post so feed/group cards show the real, current rule.
    await db.collection('posts').doc(curManageGroupId).update({whoCanJoin,howCanJoin}).catch(()=>{});
    const cachedPost=cachedPosts.find(p=>p.id===curManageGroupId);
    if(cachedPost){cachedPost.whoCanJoin=whoCanJoin;cachedPost.howCanJoin=howCanJoin;}
    showToast(t('group_settings_saved'));
    closeGroupSettings();
  }catch(e){showToast('❌ '+e.message);}
}
async function deleteGroup(){
  if(!curManageGroupId)return;
  const gid=curManageGroupId;
  try{
    const gs=await db.collection('groups').doc(gid).get();
    if(!isGroupOwner(gs.data()||{},CU.uid))return showToast(t('group_not_authorized'));
  }catch(e){showToast('❌ '+e.message);return;}
  if(!confirm(t('group_confirm_delete')))return;
  showOv(true);
  try{
    await db.collection('groups').doc(gid).delete();
    await db.collection('posts').doc(gid).delete().catch(()=>{});
    cachedPosts=cachedPosts.filter(p=>p.id!==gid);
    if(el('Phome')?.style.display!=='none')renderHome(cachedPosts,_feedShown);
    showOv(false);
    showToast(t('group_deleted'));
    closeGroupSettings();closeGroupManage();
    if(findTop==='groups')renderFindGroups(el('findGQ')?.value||'');
  }catch(e){showOv(false);showToast('❌ '+e.message);}
}
function openInviteMembers(){
  if(!curManageGroupId&&curGrp?.id)curManageGroupId=curGrp.id;
  if(!curManageGroupId)return;
  el('inviteSearchQ').value='';
  el('inviteMembersView').style.display='flex';
  pushModalState();
  loadInviteState();
}
function closeInviteMembers(){el('inviteMembersView').style.display='none';consumeModalState();}
let curInviteMembers=[],curInviteStateMap={},curInviteGroup=null;
async function loadInviteState(){
  el('inviteSearchL').innerHTML=`<p style="text-align:center;color:#888;">${t('group_loading')}</p>`;
  curInviteMembers=[];curInviteStateMap={};curInviteGroup=null;
  if(!curManageGroupId)return renderInviteSearch('');
  try{
    const gs=await db.collection('groups').doc(curManageGroupId).get();
    curInviteGroup=gs.data()||{};
    curInviteMembers=curInviteGroup.members||[];
  }catch(e){}
  try{
    const ns=await db.collection('notifications').where('kind','==','groupInvite').where('groupId','==',curManageGroupId).where('role','==','recipient').get();
    ns.docs.forEach(d=>{const n=d.data();curInviteStateMap[n.toUid]=n.state||'pending';});
  }catch(e){}
  renderInviteSearch(el('inviteSearchQ')?.value||'');
}
function inviteEligibilityReasonLabel(reason){
  if(reason==='country')return t('group_invite_reason_country_short');
  if(reason==='university')return t('group_invite_reason_university_short');
  if(reason==='major')return t('group_invite_reason_major_short');
  return '';
}
function inviteEligibilityReasonMsg(reason){
  if(reason==='country')return t('group_invite_reason_country_msg');
  if(reason==='university')return t('group_invite_reason_university_msg');
  if(reason==='major')return t('group_invite_reason_major_msg');
  return '';
}
function renderInviteSearch(q){
  const l=el('inviteSearchL');
  let list=allUsers.filter(u=>u.uid!==CU?.uid);
  const inviteRule=curInviteGroup?.whoCanBeInvited||'anyone';
  if(inviteRule==='university')list=list.filter(u=>(u.uni||'').trim()===(curInviteGroup.creatorUni||'').trim());
  else if(inviteRule==='country')list=list.filter(u=>(u.country||'').trim()===(curInviteGroup.creatorCountry||'').trim());
  else if(inviteRule==='major')list=list.filter(u=>(u.course||'').trim()===(curInviteGroup.creatorCourse||'').trim());
  if(q){const s=q.toLowerCase();list=list.filter(u=>(u.name||'').toLowerCase().includes(s)||(u.uni||'').toLowerCase().includes(s));}
  list=list.slice(0,30);
  if(!list.length){l.innerHTML=`<p style="text-align:center;color:#888;">${t('find_no_results')}</p>`;return;}
  l.innerHTML=list.map(u=>{
    const av=u.photo?`<img src="${u.photo}" style="width:100%;height:100%;object-fit:cover;">`:esc((u.name||'?')[0]||'?').toUpperCase();
    const isMember=curInviteMembers.includes(u.uid);
    const elig=curInviteGroup?groupInviteEligibility(curInviteGroup,u):{eligible:true,reason:null};
    const state=isMember?'member':(curInviteStateMap[u.uid]==='pending'?'pending':(!elig.eligible?'ineligible':'invite'));
    const btn=state==='member'?`<button class="btn" style="width:auto;padding:8px 12px;font-size:12px;" disabled>${t('group_member_check')}</button>`
      :state==='pending'?`<button class="btn inv" id="inviteBtn_${u.uid}" style="width:auto;padding:8px 12px;font-size:12px;" disabled>${t('pending')}</button>`
      :state==='ineligible'?`<button class="btn" style="width:auto;padding:8px 12px;font-size:12px;opacity:.5;cursor:not-allowed;" disabled>${t('group_invite_to_join')}</button>`
      :`<button class="btn inv" id="inviteBtn_${u.uid}" style="width:auto;padding:8px 12px;font-size:12px;" onclick="sendGroupInvite('${u.uid}','${e2(u.name||'')}')">${t('group_invite_to_join')}</button>`;
    return `<div class="card" style="display:flex;align-items:center;gap:10px;padding:10px;">
      <div onclick="openProfile('${u.uid}')" style="width:38px;height:38px;border-radius:50%;background:#dbe2f0;display:flex;align-items:center;justify-content:center;font-weight:700;overflow:hidden;flex-shrink:0;cursor:pointer;">${av}</div>
      <div style="flex:1;overflow:hidden;">
        <div onclick="openProfile('${u.uid}')" style="font-size:13px;cursor:pointer;">${esc(u.name||'?')}</div>
        ${state==='ineligible'?`<div style="font-size:11px;color:#e74c3c;">${inviteEligibilityReasonLabel(elig.reason)}</div>`:''}
      </div>
      ${btn}
    </div>`;
  }).join('');
}
async function sendGroupInvite(uid,name){
  if(!curManageGroupId)return;
  setDataRefresh(true);
  try{
    const gs=await db.collection('groups').doc(curManageGroupId).get();
    const g=gs.data()||{};
    if(!canInviteToGroup(g,CU.uid))return showToast(t('group_not_authorized'));
    if((g.members||[]).includes(uid))return showToast(t('group_already_member'));
    const invitee=allUsers.find(x=>x.uid===uid)||{};
    const elig=groupInviteEligibility(g,invitee);
    if(!elig.eligible){
      showToast(t('group_invite_not_eligible_title')+' — '+inviteEligibilityReasonMsg(elig.reason));
      renderInviteSearch(el('inviteSearchQ')?.value||'');
      return;
    }
    const notifRef=db.collection('notifications').doc('grpinv_'+curManageGroupId+'_'+uid);
    const existing=await notifRef.get();
    if(existing.exists&&existing.data().state==='pending')return showToast(t('invite_already_pending'));
    await notifRef.set({
      toUid:uid,kind:'groupInvite',role:'recipient',groupId:curManageGroupId,groupName:g.name||'',
      personName:MP?.name||'',personPhoto:myPho||'',fromUid:CU.uid,
      state:'pending',read:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()
    });
    showToast(t('group_invite_sent').replace('{name}',name));
    curInviteStateMap[uid]='pending';
    renderInviteSearch(el('inviteSearchQ')?.value||'');
  }catch(e){showToast('❌ '+e.message);}
  finally{setTimeout(()=>setDataRefresh(false),260);}
}
async function respondGroupInvite(notifId,groupId,accept){
  try{
    const newState=accept?'accepted':'declined';
    const nref=db.collection('notifications').doc(notifId);
    const ns=await nref.get();
    if(!ns.exists){showToast(t('invite_not_found'));return;}
    const n=ns.data()||{};
    if(n.toUid!==CU.uid){showToast(t('invite_not_authorized'));return;}
    if(n.state!=='pending'){showToast(t('invite_already_handled'));return;}
    const gref=db.collection('groups').doc(groupId);
    const gs=await gref.get();
    if(!gs.exists){showToast(t('group_not_found'));return;}
    const g=gs.data()||{};
    if(accept){
      if((g.blockedUsers||[]).includes(CU.uid)){showToast(t('group_blocked_generic'));return;}
      // A delivered invitation is an explicit approval to join. Do not reject
      // it by rechecking the current Invite Members filter at acceptance time;
      // that filter is enforced when the invitation is sent.
    }
    const b=db.batch();
    if(accept)b.update(gref,{members:firebase.firestore.FieldValue.arrayUnion(CU.uid)});
    b.update(nref,{state:newState,read:true,respondedAt:firebase.firestore.FieldValue.serverTimestamp()});
    b.set(db.collection('notifications').doc(),{
      toUid:n.fromUid,kind:'groupInvite',role:'sender',groupId:groupId,groupName:n.groupName||'',
      personName:MP?.name||'',personPhoto:myPho||'',
      state:newState,read:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()
    });
    await b.commit();
    showToast(accept?t('group_member_added'):t('invite_declined'));
  }catch(e){showToast('❌ '+e.message);}
}


// ── INVITE TO STUDY (person-to-person) ──
let siTargetUid=null,siTargetName='',siTargetPhoto='',siSelSubject=null,siSelCat=null;
function openStudyInvite(uid,name){
  const u=allUsers.find(x=>x.uid===uid)||{};
  siTargetUid=uid;siTargetName=name||u.name||'';siTargetPhoto=u.photo||'';
  siSelSubject=null;siSelCat=Object.keys(SUBJECT_CATEGORIES)[0];
  el('siMsg').value='';
  const av=siTargetPhoto?`<img src="${siTargetPhoto}" style="width:100%;height:100%;object-fit:cover;">`:esc((siTargetName||'?')[0]||'?').toUpperCase();
  el('siTargetHeader').innerHTML=`<div style="width:46px;height:46px;border-radius:50%;background:#dbe2f0;display:flex;align-items:center;justify-content:center;font-weight:800;overflow:hidden;flex-shrink:0;">${av}</div><div><b style="font-size:15px;">${esc(siTargetName)}</b><div style="font-size:12px;color:var(--sub);">${t('invite_header_hint')}</div></div>`;
  renderInviteCats();
  closeProfileView(true);
  el('studyInviteView').style.display='flex';
  pushModalState();
}
function renderInviteCats(){
  el('siCatSel').innerHTML=Object.keys(SUBJECT_CATEGORIES).map(k=>{
    const c=SUBJECT_CATEGORIES[k];
    const name=appLang==='fr'?c.fr:c.en;
    const on=k===siSelCat?'background:#7b2ff7;color:#fff;border-color:#7b2ff7;':'';
    return `<button type="button" class="tag" style="${on}" onclick="selectInviteCat('${k}')">${esc(name)}</button>`;
  }).join('');
  renderInviteSubjects();
}
function selectInviteCat(k){siSelCat=k;siSelSubject=null;renderInviteCats();}
function renderInviteSubjects(){
  const items=SUBJECT_CATEGORIES[siSelCat]?.items||[];
  el('siSubjSel').innerHTML=items.map(s=>{
    const on=s===siSelSubject?'background:#7b2ff7;color:#fff;border-color:#7b2ff7;':'';
    return `<button type="button" class="tag" style="${on}" onclick="toggleInviteSubject('${e2(s)}')">${esc(s)}</button>`;
  }).join('');
}
function toggleInviteSubject(s){siSelSubject=siSelSubject===s?null:s;renderInviteSubjects();}
function closeStudyInvite(){el('studyInviteView').style.display='none';siTargetUid=null;consumeModalState();}
async function sendStudyInvite(){
  if(!siTargetUid)return;
  if(!MP?.name)return showToast(t('st_toast_complete_profile'));
  if(!siSelSubject)return showToast(t('invite_pick_course'));
  const msg=v('siMsg');
  showOv(true);
  try{
    const [sent,received]=await Promise.all([
      db.collection('studyInvites').where('fromUid','==',CU.uid).where('toUid','==',siTargetUid).where('course','==',siSelSubject).get(),
      db.collection('studyInvites').where('fromUid','==',siTargetUid).where('toUid','==',CU.uid).where('course','==',siSelSubject).get()
    ]);
    const all=[...sent.docs,...received.docs].map(d=>d.data());
    const accepted=all.find(x=>x.status==='accepted');
    if(accepted){showOv(false);showToast(t('invite_already_accepted'));return;}
    const pending=all.find(x=>x.status==='pending');
    if(pending){showOv(false);showToast(t('invite_already_pending'));return;}
    const ref=db.collection('studyInvites').doc();
    const notifRef=db.collection('notifications').doc();
    const inviteData={
      fromUid:CU.uid,fromName:MP.name,fromPhoto:myPho||'',
      toUid:siTargetUid,toName:siTargetName,toPhoto:siTargetPhoto||'',
      course:siSelSubject,message:msg||null,
      status:'pending',createdAt:firebase.firestore.FieldValue.serverTimestamp()
    };
    const batch=db.batch();
    batch.set(ref,inviteData);
    batch.set(notifRef,{
      toUid:siTargetUid,kind:'studyInvite',role:'recipient',inviteId:ref.id,
      personName:MP.name,personPhoto:myPho||'',course:siSelSubject,customMessage:msg||null,
      state:'pending',read:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()
    });
    await batch.commit();
    studyInviteSources.sent.push({id:ref.id,...inviteData});
    rebuildStudyInviteMap();
    showOv(false);showToast(t('invite_sent'));closeStudyInvite();
  }catch(e){showOv(false);showToast('❌ '+e.message);}
}
async function respondStudyInvite(inviteId,accept){
  try{
    const iref=db.collection('studyInvites').doc(inviteId);
    const isnap=await iref.get();
    if(!isnap.exists){showToast(t('invite_not_found'));return;}
    const inv=isnap.data();
    if(inv.toUid!==CU.uid){showToast(t('invite_not_authorized'));return;}
    if(inv.status!=='pending'){showToast(t('invite_already_handled'));return;}
    const newState=accept?'accepted':'declined';
    const mine=await db.collection('notifications').where('inviteId','==',inviteId).where('toUid','==',CU.uid).get();
    const b=db.batch();
    b.update(iref,{status:newState,respondedAt:firebase.firestore.FieldValue.serverTimestamp()});
    mine.docs.forEach(d=>b.update(d.ref,{state:newState,read:true}));
    b.set(db.collection('notifications').doc(),{
      toUid:inv.fromUid,kind:'studyInvite',role:'sender',inviteId:inviteId,
      personName:MP?.name||'',personPhoto:myPho||'',course:inv.course,fromRecipientUid:CU.uid,
      state:newState,read:false,createdAt:firebase.firestore.FieldValue.serverTimestamp()
    });
    await b.commit();
    if(accept){
      studyInviteSources.receivedAccepted=studyInviteSources.receivedAccepted.filter(x=>x.id!==inviteId);
      studyInviteSources.receivedAccepted.push({id:inviteId,...inv,status:'accepted'});
      rebuildStudyInviteMap();
    }
    showToast(accept?t('invite_accepted'):t('invite_declined'));
    if(accept)openChat(inv.fromName||'',inv.fromUid);
  }catch(e){showToast('❌ '+e.message);}
}
function inviteAgainFromCard(uid,name){
  const u=allUsers.find(x=>x.uid===uid);
  if(!u)return showToast(t('group_not_found'));
  openStudyInvite(uid,name||u.name||'');
}

// ── HELPERS ──
function el(id){return document.getElementById(id);}
function toggleSidebarNav(){
  document.body.classList.toggle('nav-open');
  try{localStorage.setItem('slNavOpen',document.body.classList.contains('nav-open')?'1':'0');}catch(e){}
}
(function initSidebarNavState(){
  try{if(localStorage.getItem('slNavOpen')==='1')document.body.classList.add('nav-open');}catch(e){}
})();
(function syncHeaderHeightVar(){
  function sync(){
    const h=document.querySelector('.hdr');
    if(h)document.documentElement.style.setProperty('--hdr-h',h.offsetHeight+'px');
  }
  sync();
  window.addEventListener('resize',sync);
  window.addEventListener('load',sync);
})();
function v(id){return(el(id)?.value||'').trim();}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function e2(s){return String(s||'').replace(/\\/g,'\\\\').replace(/'/g,"\\'");}
function openPhoneSettings(){
  // Try app-level settings URI schemes for mobile
  const ua=navigator.userAgent;
  if(/iPhone|iPad|iPod/.test(ua)){window.location.href='App-Prefs:root';}
  else if(/Android/.test(ua)){window.location.href='intent:#Intent;action=android.settings.SETTINGS;end';}
  else{showToast('⚙️ Open your device Settings app to change language, time, and other preferences.');}
}
function toggleDark(){dark=!dark;document.body.classList.toggle('dark',dark);}
const TOAST_PAIRS=[
  ['❌ Statut expiré','❌ Status expired'],['Profil','Profile'],['Profil introuvable','Profile not found'],['Groupe introuvable','Group not found'],['Tu ne peux pas répondre à ton propre statut',"You can't reply to your own status"],['Tu ne peux pas te répondre à toi-même',"You can't reply to yourself"],['Transféré depuis un autre statut','Forwarded from another status'],['Rien à enregistrer, statut texte seul','Nothing to save, text-only status'],['📷 Photo prête','📷 Photo ready'],['📁 Fichier partagé !','📁 File shared!'],['Vocal envoyé','Voice sent'],['❌ Impossible de copier','❌ Unable to copy'],['Partage non supporté sur cet appareil','Sharing is not supported on this device'],['❌ Impossible de lire cet audio. Le fichier est indisponible ou le réseau a été interrompu.','❌ Unable to play this audio. The file is unavailable or the network was interrupted.'],['⚠️ Cet audio est indisponible.','⚠️ This audio is unavailable.'],['⚠️ Lecture impossible. Appuyez de nouveau sur lecture.','⚠️ Playback failed. Press play again.'],['⚠️ Lecture audio interrompue.','⚠️ Audio playback interrupted.'],['⚠️ Rien n’a été enregistré.','⚠️ Nothing was recorded.'],['⚠️ L’audio n’a pas pu être envoyé. Réessayez.','⚠️ The audio could not be sent. Try again.'],['⚠️ Envoi vocal impossible. Réessayez.','⚠️ Voice message could not be sent. Try again.'],['🎙️ Erreur du microphone. Réessayez.','🎙️ Microphone error. Try again.'],['🎙️ Microphone non supporté. Utilisez Chrome.','🎙️ Microphone not supported. Use Chrome.'],['⚠️ Vidéo trop volumineuse. Maximum 200 Mo.','⚠️ Video too large. Maximum 200 MB.'],['⚠️ Audio trop volumineux. Maximum 50 Mo.','⚠️ Audio too large. Maximum 50 MB.'],['⚠️ Document trop volumineux. Maximum 50 Mo.','⚠️ Document too large. Maximum 50 MB.'],['Fil actualisé','Feed refreshed'],['Toutes les publications sont chargées','All posts loaded'],['📢 Publication publiée !','📢 Post published!'],['❌ Veuillez coller un lien d’abord','❌ Please paste a link first'],['❌ Veuillez coller un lien valide','❌ Please paste a valid link'],['🚩 Signalement envoyé. Merci.','🚩 Report submitted. Thank you.'],['❌ Impossible d’envoyer le signalement','❌ Could not submit report'],['⚙️ Ouvrez les Paramètres de votre appareil pour modifier la langue, l’heure et les autres préférences.','⚙️ Open your device Settings app to change language, time, and other preferences.']
];
const TOAST_PAIRS_EXTRA=[['🎙️ Android a interrompu le microphone. Vérifiez Chrome puis réessayez.','🎙️ Android interrupted the microphone. Check Chrome and try again.'],['📧 Email de réinitialisation envoyé !','📧 Reset email sent!'],['❌ Impossible de se déconnecter. Réessayez.','❌ Unable to disconnect. Please try again.'],['❌ Déconnectez-vous puis reconnectez-vous d’abord','❌ Sign out and back in first'],['📢 Publié !','📢 Posted!'],['❌ Complétez d’abord votre profil','❌ Complete your profile first'],['📋 Copié, prêt à partager','📋 Copied, ready to share'],['⏳ Finalisation du vocal en cours…','⏳ Finishing the voice message…'],['Tu ne peux pas répondre à ton propre statut','You can’t reply to your own status'],['Tu ne peux pas te répondre à toi-même','You can’t reply to yourself'],['🎙️ Microphone bloqué. Ouvrez le cadenas de Chrome, choisissez Autoriser, puis revenez ici.','🎙️ Microphone blocked. Tap the lock icon in Chrome, choose Allow, then come back here.'],['⭐ Ajouté aux favoris !','⭐ Favourited!'],['💔 Retiré des favoris','💔 Removed'],['❌ Utilisateur introuvable. Essayez depuis l’onglet Trouver.','❌ User not found. Try from Find tab.'],['❌ Vous ne pouvez pas vous écrire à vous-même','❌ Cannot message yourself'],['❌ Échec de l’envoi. Vérifiez votre connexion et réessayez.','❌ Sending failed. Check your connection and try again.'],['❌ Échec de l’envoi. Réessayez.','❌ Sending failed. Try again.'],['⚠️ Autorisez les pop-ups','⚠️ Allow popups'],['⚠️ Vidéo trop volumineuse. Max 200 Mo.','⚠️ Video too large. Max 200MB.'],['⚠️ Audio trop volumineux. Max 50 Mo.','⚠️ Audio too large. Max 50MB.'],['⚠️ Document trop volumineux. Max 200 Mo.','⚠️ Document too large. Max 200MB.'],['⚠️ Impossible de lire cet audio. Le fichier est indisponible ou le réseau a été interrompu.','⚠️ Unable to play this audio. The file is unavailable or the network was interrupted.'],['Supprimé pour tous','Deleted for everyone'],['Supprimé pour vous','Deleted for you']];
// Messages that end with a dynamic part (error text, counts).
const TOAST_PREFIXES=[
  ['❌ Échec de l’envoi : ','❌ Upload failed: '],
  ['❌ Erreur de messagerie : ','❌ Inbox error: '],
  ['❌ Erreur de messagerie : ','❌ setupInbox failed: '],
  ['Erreur: ','Error: '],
  ['Erreur : ','Error: '],
  ['⚠️ Statut non synchronisé: ','⚠️ Status not synced: '],
  ['❌ Impossible d’effacer les notifications','❌ Could not clear notifications']
];
function localizeToastMessage(msg){
  const raw=String(msg??'');
  const pair=TOAST_PAIRS.concat(TOAST_PAIRS_EXTRA).find(([fr,en])=>raw===fr||raw===en);
  if(pair)return appLang==='en'?pair[1]:pair[0];
  for(const [fr,en] of TOAST_PREFIXES){
    if(raw.startsWith(en))return appLang==='en'?raw:fr+raw.slice(en.length);
    if(raw.startsWith(fr))return appLang==='en'?en+raw.slice(fr.length):raw;
  }
  let m=raw.match(/^❌ Could not delete (\d+) message\(s\): (.*)$/);
  if(m)return appLang==='en'?raw:'❌ Impossible de supprimer '+m[1]+' message(s) : '+m[2];
  m=raw.match(/^💬 (\d+) unread messages?$/);
  if(m)return appLang==='en'?raw:'💬 '+m[1]+' message'+(m[1]>1?'s':'')+' non lu'+(m[1]>1?'s':'');
  return raw;
}
function localizeToastMessage_old(msg){
  const raw=String(msg??'');
  const pair=TOAST_PAIRS.find(([fr,en])=>raw===fr||raw===en);
  return pair?(appLang==='en'?pair[1]:pair[0]):raw;
}
function stripToastIcons(value){
  return String(value??'')
    // Remove emoji, pictographs, dingbats, decorative symbols, variation
    // selectors and zero-width joiners while preserving normal text and punctuation.
    .replace(/[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0E}\u{FE0F}\u{200D}\u{20E3}]/gu,'')
    .replace(/[ \t]{2,}/g,' ')
    .replace(/^[ \t]+|[ \t]+$/g,'');
}
function showToast(msg,color){
  const t=el('toast');
  // Toasts remain text-only: no emoji, icon, or decorative symbol is displayed.
  t.textContent=stripToastIcons(localizeToastMessage(msg));
  const statusOpen=el('statusView')?.style.display!=='none'&&el('statusView')?.style.display;
  const themedColor=color||(statusOpen?viewingCategoryColor():null);
  t.style.background=themedColor||'';
  t.style.display='block';
  clearTimeout(t._t);
  t._t=setTimeout(()=>t.style.display='none',4000);
}
const CAT_TOAST_COLOR={dispo:'#1e8a4c',revision:'#1d4ed8',aide:'#c2570a',session:'#6b21c9',pause:'#5c6478',objectif:'#a67c00',givehelp:'#000'};
function creatingCategoryColor(){return selStatusCat?CAT_TOAST_COLOR[selStatusCat]:null;}
function viewingCategoryColor(){
  if(!curStatusUid)return null;
  const u=allUsers.find(x=>x.uid===curStatusUid);
  const sp=activeStatusOf(u);
  return sp?.category?CAT_TOAST_COLOR[sp.category]:null;
}
function now(){const d=new Date();return d.getHours().toString().padStart(2,'0')+':'+d.getMinutes().toString().padStart(2,'0');}
function messageTime(){return Date.now();}
function showOv(v){
  // Data actions use the lightweight blue top bar only. Keep the full-screen
  // spinner reserved for the initial authentication shell hydration.
  el('ov').style.display='none';
  setDataRefresh(v);
}
let refreshStartedAt=0,refreshHideTimer=null;
function setDataRefresh(v){
  const b=el('dataRefreshBar');
  if(!b)return;
  const fill=b.querySelector('span');
  clearTimeout(refreshHideTimer);
  if(v){
    refreshStartedAt=Date.now();
    b.classList.remove('active');
    if(fill){fill.style.animation='none';fill.style.width='0%';void fill.offsetWidth;fill.style.animation='';}
    requestAnimationFrame(()=>b.classList.add('active'));
  }else{
    // Keep only a short minimum duration so the bar does not linger after a
    // fast Firebase response has already completed the action.
    const wait=Math.max(0,220-(Date.now()-refreshStartedAt));
    refreshHideTimer=setTimeout(()=>{
      b.classList.remove('active');
      if(fill){fill.style.animation='none';fill.style.width='0%';}
    },wait);
  }
}
function refreshPostsForNotification(){
  return db.collection('posts').orderBy('createdAt','desc').limit(30).get().then(sn=>{
    cachedPosts=sn.docs.map(d=>({id:d.id,...d.data()}));
    return cachedPosts;
  });
}
function tab(id){
  document.querySelectorAll('.page').forEach(p=>p.style.display='none');
  el('P'+id).style.display='block';
  document.querySelectorAll('.ni').forEach(n=>n.classList.remove('on'));
  el('n'+id)?.classList.add('on');
  if(id==='home'&&cachedPosts.length>0){
    _feedShown=10;
    renderHome(cachedPosts,_feedShown);
    _feedUnseen.clear();paintFeedBadge();
  }
  if(id==='home')renderStatusBar();
  // If already on home and tapped again - refresh feed from Firestore
  if(id==='home'&&el('Phome').style.display!=='none'&&arguments[1]==='refresh'){
    setDataRefresh(true);
    db.collection('posts').orderBy('createdAt','desc').limit(30).get().then(sn=>{
      cachedPosts=sn.docs.map(d=>({id:d.id,...d.data()}));
      _feedShown=10;
      renderHome(cachedPosts,_feedShown);
      showToast('Feed refreshed');
    }).catch(()=>{}).finally(()=>setTimeout(()=>setDataRefresh(false),260));
  }
  if(id==='find'){
    if(allUsers.length>0)renderFind(el('findQ')?.value||'');
    else db.collection('users').get().then(sn=>{allUsers=sn.docs.map(d=>({...d.data(),uid:d.id}));renderFind('');});
  }
  if(id==='msgs'){/* setupInbox handles real-time inbox updates */}
  if(id==='alerts'){
    db.collection('notifications').where('toUid','==',CU.uid).where('read','==',false).get()
      .then(sn=>{const b=db.batch();sn.docs.forEach(d=>b.update(d.ref,{read:true}));return b.commit();}).catch(()=>{});
  }
}
document.addEventListener('click',e=>{if(!e.target.closest('#emojiP')&&!e.target.closest('.mabtn'))el('emojiP').style.display='none';});

function setupNavigation(){
  const activate=item=>{
    const id=item?.dataset?.tab;
    if(!id)return;
    const home=el('Phome');
    if(id==='home'&&home&&home.style.display!=='none')tab('home','refresh');
    else tab(id);
    // Selecting a menu item must not collapse the desktop navigation bubble.
    if(window.innerWidth>=1024){
      document.body.classList.add('nav-open');
      try{localStorage.setItem('slNavOpen','1');}catch(e){}
    }
  };
  document.querySelectorAll('.ni[data-tab]').forEach(item=>{
    item.addEventListener('click',()=>activate(item));
    item.addEventListener('keydown',event=>{
      if(event.key==='Enter'||event.key===' '){event.preventDefault();activate(item);}
    });
  });
  el('darkModeBtn')?.addEventListener('click',()=>toggleDark());
  el('alertsBtn')?.addEventListener('click',()=>tab('alerts'));
}
function setupPWA(){
  if(!('serviceWorker' in navigator))return;
  const workerUrl=new URL('sw-v90.js?v=studylink-pwa-256',location.href).href;
  navigator.serviceWorker.getRegistrations().then(regs=>Promise.all(regs.filter(reg=>reg.active?.scriptURL!==workerUrl).map(reg=>reg.unregister()))).then(()=>navigator.serviceWorker.register(workerUrl,{scope:'./',updateViaCache:'none'})).then(reg=>{
    reg.update().catch(()=>{});
    if(reg.waiting)reg.waiting.postMessage({type:'SKIP_WAITING'});
  }).catch(err=>console.warn('PWA service worker unavailable:',err));
  let installEvent=null;
  const banner=el('installBanner'),installBtn=el('installBtn'),dismiss=el('installDismiss');
  const isStandalone=()=>Boolean(window.matchMedia?.('(display-mode: standalone)')?.matches||window.matchMedia?.('(display-mode: fullscreen)')?.matches||navigator.standalone===true);
  const wasDismissed=()=>{try{return localStorage.getItem('studylinkInstallDismissed')==='1';}catch{return false;}};
  const hide=()=>banner?.classList.remove('show');
  const show=()=>{if(!isStandalone()&&!wasDismissed())banner?.classList.add('show');};
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();installEvent=event;show();
  });
  window.setTimeout(show,900);
  installBtn?.addEventListener('click',async()=>{
    if(!installEvent){showToast(t('install_manual'));return;}
    const event=installEvent;installEvent=null;hide();
    try{
      await event.prompt();
      const choice=await event.userChoice;
      if(choice?.outcome==='accepted')showToast(t('install_success'));
    }catch(e){console.warn('Install prompt unavailable:',e);showToast(t('install_error'));}
  });
  dismiss?.addEventListener('click',()=>{try{localStorage.setItem('studylinkInstallDismissed','1');}catch{}hide();});
  window.addEventListener('appinstalled',()=>{installEvent=null;hide();showToast(t('install_done'));});
}
function bootstrapStudyLink(){
  applyTranslations();
  setupNavigation();
  setupPWA();
  const disconnectButton=el('disconnectBtn');
  disconnectButton?.addEventListener('click',()=>{void doOut();});
  // Countries
  const uc=el('uC');COUNTRIES.forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;uc.appendChild(o);});
  // Categorized subject pickers used by Post and Statut
  renderSubjectPicker('post');
  setupSubjectPicker();
  el('mIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();smartSend();}});
  el('gIn').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();smartGSend();}});
  el('stVReplyInput')?.addEventListener('input',onStatusReplyInput);
  el('stVReplyInput')?.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();smartStatusReply();}});
  el('stMsg')?.addEventListener('focus',showStatusColorCompanion);
  el('stMsg')?.addEventListener('blur',()=>scheduleStatusCompanionHide('stColorCompanion'));
  window.visualViewport?.addEventListener('resize',syncStatusCompanionViewport);
  window.visualViewport?.addEventListener('scroll',syncStatusCompanionViewport);
  window.addEventListener('resize',syncStatusCompanionViewport);
  syncStatusCompanionViewport();
  setupVoiceSwipe('stVReplyBtn',startStatusVoice,stopAndSendStatusVoice,cancelStatusVoice);
}
const startStudyLink=()=>{
  if(window.__studylinkBooted)return;
  window.__studylinkBooted=true;
  bootstrapStudyLink();
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',startStudyLink,{once:true});
else startStudyLink();
// Firebase auth and the first feed snapshot can be slow on mobile. Keep the
// same blue progress cue visible during that initial refresh instead of only
// showing the dimmed overlay and spinner.
setTimeout(()=>setDataRefresh(true),0);
