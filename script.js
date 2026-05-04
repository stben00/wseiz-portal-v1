const $=s=>document.querySelector(s);const $$=s=>document.querySelectorAll(s);

// ─── DATA STORE ───
const STORE={
  defaults:{
    programs:[
      {name:'Computer Science',level:'Bachelor',duration:'3.5 years',language:'English / Polish',mode:'Full-time',faculty:'Technology',city:'Warsaw'},
      {name:'Management & Marketing',level:'Bachelor',duration:'3 years',language:'Polish',mode:'Full-time / Part-time',faculty:'Economics',city:'Warsaw'},
      {name:'Architecture',level:'Master',duration:'2 years',language:'Polish',mode:'Full-time',faculty:'Architecture',city:'Warsaw'},
      {name:'Ecology & Environmental Management',level:'Bachelor',duration:'3.5 years',language:'Polish',mode:'Full-time',faculty:'Ecology',city:'Warsaw'},
      {name:'Data Science & AI',level:'Master',duration:'2 years',language:'English',mode:'Full-time',faculty:'Technology',city:'Warsaw'},
      {name:'International Business',level:'Bachelor',duration:'3 years',language:'English',mode:'Full-time / Part-time',faculty:'Economics',city:'Warsaw'},
      {name:'Interior Design',level:'Bachelor',duration:'3.5 years',language:'Polish',mode:'Full-time',faculty:'Architecture',city:'Warsaw'},
      {name:'Sustainable Development',level:'Master',duration:'2 years',language:'English / Polish',mode:'Part-time',faculty:'Ecology',city:'Warsaw'},
    ],
    posts:[
      {title:'How to Prepare for Your Project Presentation',category:'Study Tips',date:'2026-04-22',text:'Practical advice for students presenting their academic web projects and research work.',emoji:'💡'},
      {title:'Open Day at WSEiZ Warsaw – What to Expect',category:'Events',date:'2026-04-18',text:'Candidates can meet lecturers, current students and programme coordinators at our open campus day.',emoji:'🎓'},
      {title:'Top 5 Reasons to Study Ecology in 2026',category:'Environment',date:'2026-04-10',text:'Why environmental studies are more relevant and in-demand than ever before in the current job market.',emoji:'🌿'},
      {title:'New Student Support Centre Opens',category:'University News',date:'2026-04-12',text:'Students can now receive guidance about documents, courses and schedules at the new support centre.',emoji:'🏛️'},
      {title:'International Student Networking Evening',category:'Student Life',date:'2026-04-16',text:'A networking event for students from different countries to connect and share experiences.',emoji:'🌍'},
      {title:'Preparing a Professional Project Report',category:'Study Tips',date:'2026-04-20',text:'How to describe goals, technologies and features of your academic website project.',emoji:'📝'},
    ],
    events:[
      {name:'Open Day',date:'2026-04-10',location:'Main Campus Hall',desc:'Presentation of programmes, admissions consultation and campus tour.'},
      {name:'Career Workshop',date:'2026-04-14',location:'Room 203',desc:'CV writing, LinkedIn profile and interview preparation with industry experts.'},
      {name:'WordPress Project Presentation',date:'2026-04-22',location:'Computer Lab B2',desc:'Academic project presentation and evaluation by the committee.'},
      {name:'Ecology Conference',date:'2026-04-28',location:'Conference Room A',desc:'Annual student ecology research conference and poster session.'},
    ],
    settings:{university:'WSEiZ Academic Connection Portal',color:'#0ECB81',email:'info@wseiz.example.pl'},
    messages:[]
  },
  get(key){let v=localStorage.getItem('wseiz_'+key);if(!v){localStorage.setItem('wseiz_'+key,JSON.stringify(this.defaults[key]));return this.defaults[key]}try{return JSON.parse(v)}catch(e){return this.defaults[key]}},
  set(key,val){localStorage.setItem('wseiz_'+key,JSON.stringify(val))}
};

// ─── INIT ───
document.addEventListener('DOMContentLoaded',()=>{
  initNav();
  initReveal();
  initCounters();
  renderFeaturedPrograms();
  renderLatestPosts();
  renderUpcomingEvents();
  initBlogPage();
  initProgramsPage();
  initEventsPage();
  initContact();
  initAdmin();
});

// ─── NAV ───
function initNav(){
  const btn=$('#menuBtn'),nav=$('#navLinks'),nb=$('#navbar');
  if(btn&&nav)btn.addEventListener('click',()=>nav.classList.toggle('open'));
  window.addEventListener('scroll',()=>{if(nb)nb.classList.toggle('scrolled',scrollY>10)},{passive:true});
  const cur=location.pathname.split('/').pop()||'index.html';
  $$('.nav-links a').forEach(a=>{
    a.classList.toggle('active',a.getAttribute('href')===cur);
  });
}

// ─── SCROLL REVEAL ───
function initReveal(){
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}});
  },{threshold:0.1});
  $$('.reveal').forEach(el=>io.observe(el));
}

// ─── COUNTERS ───
function initCounters(){
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){animCounter(e.target);io.unobserve(e.target)}});
  },{threshold:0.5});
  $$('.counter').forEach(el=>io.observe(el));
}
function animCounter(el){
  const target=+el.dataset.target,suf=el.dataset.suffix||'';
  const dur=1800,step=target/(dur/16);
  let cur=0;
  const t=setInterval(()=>{cur=Math.min(cur+step,target);el.textContent=Math.round(cur)+suf;if(cur>=target)clearInterval(t)},16);
}

// ─── PROGRAM CARD ───
const FAC_EMOJI={Technology:'💻',Economics:'📊',Architecture:'🏛️',Ecology:'🌿'};
function progCard(p){
  const lc=p.level==='Bachelor'?'level-bachelor':p.level==='Master'?'level-master':'level-phd';
  const em=FAC_EMOJI[p.faculty]||'🎓';
  return`<div class="prog-card reveal">
    <div class="prog-card-top">
      <div class="prog-faculty">${em} ${p.faculty||'WSEiZ'}</div>
      <h3>${p.name}</h3>
      <div class="prog-meta">
        <span class="prog-meta-item">⏱ ${p.duration}</span>
        <span class="prog-meta-item">📖 ${p.mode}</span>
        <span class="prog-meta-item">🌐 ${p.language}</span>
        <span class="prog-meta-item">📍 ${p.city||'Warsaw'}</span>
      </div>
    </div>
    <div class="prog-card-bottom">
      <span class="level-badge ${lc}">${p.level}</span>
      <a href="contact.html" class="btn btn-primary btn-sm">Apply →</a>
    </div>
  </div>`;
}

function renderFeaturedPrograms(){
  const el=$('#featuredPrograms');
  if(!el)return;
  el.innerHTML=STORE.get('programs').slice(0,3).map(progCard).join('');
  initReveal();
}

// ─── BLOG CARD ───
const BGRADS=['linear-gradient(135deg,#dbeafe,#dcfce7)','linear-gradient(135deg,#fde68a,#dcfce7)','linear-gradient(135deg,#fce7f3,#e0e7ff)','linear-gradient(135deg,#d1fae5,#e0f2fe)','linear-gradient(135deg,#fef3c7,#fce7f3)','linear-gradient(135deg,#e0e7ff,#dcfce7)'];
function blogCard(p,i){
  const em=p.emoji||'📰';
  return`<div class="blog-card blog-post reveal">
    <div class="blog-img" style="background:${BGRADS[i%BGRADS.length]}">
      <span>${em}</span>
      <span class="cat-pill">${p.category}</span>
    </div>
    <div class="blog-body">
      <h3>${p.title}</h3>
      <p>${p.text}</p>
      <div class="blog-meta">
        <span>📅 ${p.date}</span>
        <span>· ${p.category}</span>
      </div>
    </div>
  </div>`;
}

function renderLatestPosts(){
  const el=$('#latestPosts');
  if(!el)return;
  el.innerHTML=STORE.get('posts').slice(0,3).map(blogCard).join('');
  initReveal();
}

// ─── EVENT CARD ───
const MONTHS=['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function eventCard(ev){
  const d=ev.date.split('-');
  return`<div class="event-card reveal">
    <div class="event-date-box">
      <strong>${d[2]}</strong>
      <span>${MONTHS[+d[1]]} ${d[0]}</span>
    </div>
    <div class="event-info">
      <h4>${ev.name}</h4>
      <p>${ev.desc}</p>
      <span class="event-loc">📍 ${ev.location}</span>
    </div>
  </div>`;
}

function renderUpcomingEvents(){
  const el=$('#upcomingEvents');
  if(!el)return;
  el.innerHTML=STORE.get('events').slice(0,3).map(eventCard).join('');
  initReveal();
}

// ─── BLOG PAGE ───
function initBlogPage(){
  const grid=$('#blogGrid');
  if(!grid)return;
  const render=q=>{
    const posts=STORE.get('posts');
    const f=q?posts.filter(p=>p.title.toLowerCase().includes(q)||p.text.toLowerCase().includes(q)||p.category.toLowerCase().includes(q)):posts;
    grid.innerHTML=f.length?f.map(blogCard).join(''):'<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--muted)"><div style="font-size:48px;margin-bottom:12px">📭</div><p>No posts found.</p></div>';
    initReveal();
  };
  render('');
  const s=$('#blogSearch');
  if(s)s.addEventListener('input',()=>render(s.value.toLowerCase().trim()));
}

// ─── PROGRAMS PAGE ───
function initProgramsPage(){
  const grid=$('#programsGrid'),countEl=$('#progCount');
  if(!grid)return;
  let level='all',q='';
  const render=()=>{
    const progs=STORE.get('programs');
    const f=progs.filter(p=>{
      const ml=level==='all'||p.level.toLowerCase()===level;
      const mq=!q||p.name.toLowerCase().includes(q)||(p.faculty||'').toLowerCase().includes(q);
      return ml&&mq;
    });
    if(countEl)countEl.innerHTML=`Showing <span>${f.length}</span> programme${f.length!==1?'s':''}`;
    grid.innerHTML=f.length?f.map(progCard).join(''):'<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--muted)"><div style="font-size:48px;margin-bottom:12px">🎓</div><p>No programmes match your search.</p></div>';
    initReveal();
  };
  render();
  $$('.prog-filter-chip').forEach(chip=>{
    chip.addEventListener('click',()=>{
      $$('.prog-filter-chip').forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      level=chip.dataset.level;
      render();
    });
  });
  const ps=$('#progSearch');
  if(ps)ps.addEventListener('input',()=>{q=ps.value.toLowerCase().trim();render();});
}

// ─── EVENTS PAGE ───
function initEventsPage(){
  const cal=$('#calendarGrid');
  if(!cal)return;
  const events=STORE.get('events');
  const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  days.forEach(d=>{const dn=document.createElement('div');dn.className='cal-day-name';dn.textContent=d;cal.appendChild(dn)});
  // April 2026 starts on Wednesday = offset 2
  for(let i=0;i<2;i++){const blank=document.createElement('div');blank.className='cal-day';cal.appendChild(blank)}
  for(let d=1;d<=30;d++){
    const iso=`2026-04-${String(d).padStart(2,'0')}`;
    const ev=events.find(x=>x.date===iso);
    const div=document.createElement('div');
    div.className='cal-day'+(ev?' has-event':'')+(d===28?' today':'');
    div.innerHTML=`<span>${d}</span>${ev?`<small>${ev.name}</small>`:''}`;
    if(ev)div.onclick=()=>alert(`📅 ${ev.name}\n📍 ${ev.location}\n\n${ev.desc}`);
    cal.appendChild(div);
  }
  const list=$('#eventList');
  if(list)list.innerHTML=events.map(eventCard).join('');
  initReveal();
}

// ─── CONTACT ───
function initContact(){
  const form=$('#contactForm');
  if(!form)return;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(form).entries());
    if(!data.firstName||!data.lastName||!data.email||!data.program){showNotice('#formNotice','Please complete all required fields.','error');return}
    data.date=new Date().toLocaleString();
    const msgs=STORE.get('messages');msgs.push(data);STORE.set('messages',msgs);
    form.reset();
    showNotice('#formNotice','✓ Thank you! Your application has been submitted successfully.','success');
  });
}

function showNotice(sel,msg,type){
  const el=$(sel);if(!el)return;
  el.textContent=msg;el.className=`notice ${type}`;el.style.display='block';
  setTimeout(()=>el.style.display='none',6000);
}

// ─── ADMIN ───
function initAdmin(){
  if(!$('.admin-wrap'))return;
  $$('.admin-link').forEach(a=>a.onclick=e=>{
    const t=a.getAttribute('href');
    if(!t||!t.startsWith('#'))return;
    e.preventDefault();
    $$('.admin-section').forEach(s=>s.classList.remove('active'));
    $$('.admin-link').forEach(l=>l.classList.remove('active'));
    if($(t))$(t).classList.add('active');
    a.classList.add('active');
  });
  renderAdmin();bindAdminForms();
}
function renderAdmin(){
  renderAdminStats();renderAdminPrograms();renderAdminPosts();renderAdminEvents();renderAdminMessages();
  const s=STORE.get('settings');
  ['university','color','email'].forEach(k=>{const el=$(`#set_${k}`);if(el)el.value=s[k]||''});
}
function renderAdminStats(){
  const m={statPrograms:STORE.get('programs').length,statPosts:STORE.get('posts').length,statEvents:STORE.get('events').length,statMessages:STORE.get('messages').length};
  Object.entries(m).forEach(([id,v])=>{const el=$('#'+id);if(el)el.textContent=v});
}
function renderAdminPrograms(){
  const tb=$('#programRows');if(!tb)return;
  tb.innerHTML=STORE.get('programs').map((p,i)=>`<tr><td>${p.name}</td><td>${p.level}</td><td>${p.faculty||'—'}</td><td>${p.duration}</td><td>${p.mode}</td><td><button class="btn btn-sm btn-danger" onclick="delItem('programs',${i})">Delete</button></td></tr>`).join('')||'<tr><td colspan="6" style="text-align:center;color:var(--muted)">No programs yet.</td></tr>';
}
function renderAdminPosts(){
  const tb=$('#postRows');if(!tb)return;
  tb.innerHTML=STORE.get('posts').map((p,i)=>`<tr><td>${p.title}</td><td>${p.category}</td><td>${p.date}</td><td>${p.text.slice(0,60)}…</td><td><button class="btn btn-sm btn-danger" onclick="delItem('posts',${i})">Delete</button></td></tr>`).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--muted)">No posts yet.</td></tr>';
}
function renderAdminEvents(){
  const tb=$('#eventRows');if(!tb)return;
  tb.innerHTML=STORE.get('events').map((ev,i)=>`<tr><td>${ev.date}</td><td>${ev.name}</td><td>${ev.location}</td><td>${ev.desc.slice(0,50)}…</td><td><button class="btn btn-sm btn-danger" onclick="delItem('events',${i})">Delete</button></td></tr>`).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--muted)">No events yet.</td></tr>';
}
function renderAdminMessages(){
  const box=$('#messageRows');if(!box)return;
  const m=STORE.get('messages');
  box.innerHTML=m.length?m.map(msg=>`<tr><td>${msg.date||''}</td><td>${msg.firstName} ${msg.lastName}</td><td>${msg.email}</td><td>${msg.program}</td><td>${msg.message||''}</td></tr>`).join(''):'<tr><td colspan="5" style="text-align:center;color:var(--muted)">No messages yet.</td></tr>';
}
function bindAdminForms(){
  const pf=$('#programForm');
  if(pf)pf.onsubmit=e=>{e.preventDefault();const a=STORE.get('programs');a.push(Object.fromEntries(new FormData(pf).entries()));STORE.set('programs',a);pf.reset();renderAdmin()};
  const bf=$('#postForm');
  if(bf)bf.onsubmit=e=>{e.preventDefault();const a=STORE.get('posts');a.push(Object.fromEntries(new FormData(bf).entries()));STORE.set('posts',a);bf.reset();renderAdmin()};
  const ef=$('#eventForm');
  if(ef)ef.onsubmit=e=>{e.preventDefault();const a=STORE.get('events');a.push(Object.fromEntries(new FormData(ef).entries()));STORE.set('events',a);ef.reset();renderAdmin()};
  const sf=$('#settingsForm');
  if(sf)sf.onsubmit=e=>{e.preventDefault();STORE.set('settings',Object.fromEntries(new FormData(sf).entries()));renderAdmin();showNotice('#settingsNotice','✓ Settings saved.','success')};
}
function delItem(key,i){const a=STORE.get(key);a.splice(i,1);STORE.set(key,a);renderAdmin()}

// ─── DOWNLOADS ───
function dlText(name,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=name;a.click()}
function downloadGuide(){dlText('WSEiZ_Student_Guide.txt','WSEiZ Academic Connection Portal — Student Guide 2026\n\nWelcome to WSEiZ Warsaw!\nProgrammes, services, events and contacts.\n\nul. Olszewska 12, 00-792 Warszawa\ninfo@wseiz.example.pl | +48 22 000 00 00\n\nOffice hours: Mon–Fri 09:00–16:00, Sat 09:00–13:00')}
function downloadCalendar(){dlText('WSEiZ_April_2026_Calendar.txt','WSEiZ APRIL 2026 EVENTS\n\n'+STORE.get('events').map(e=>`${e.date}  ${e.name}\n  📍 ${e.location}\n  ${e.desc}`).join('\n\n'))}
