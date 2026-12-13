const $=s=>document.querySelector(s),root=document.documentElement

/* ---------- Theme ---------- */
const themeBtn=$('#theme')
function setTheme(t,save){
  root.dataset.theme=t
  themeBtn.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')
  if(save){try{localStorage.setItem('theme',t)}catch(e){}}
  document.dispatchEvent(new Event('themechange'))
}
setTheme(root.dataset.theme||'light')
themeBtn.onclick=()=>{
  root.classList.add('theme-anim');setTheme(root.dataset.theme==='dark'?'light':'dark',true)
  setTimeout(()=>root.classList.remove('theme-anim'),350)
}

/* ---------- Header / menu ---------- */
const menu=$('#menu'),nav=$('nav'),header=$('header')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)}
new IntersectionObserver(([e])=>header.classList.toggle('scrolled',!e.isIntersecting)).observe($('.status'))

/* active nav link */
const links=[...nav.querySelectorAll('a')]
const navObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'})
;['projects','experience','skills','about','contact'].forEach(id=>navObs.observe(document.getElementById(id)))

/* ---------- Copy email ---------- */
$('#copy').onclick=async function(){try{await navigator.clipboard.writeText('prashantwrk82@gmail.com');this.textContent='Copied ✓'}catch{this.textContent='Select the address to copy'}setTimeout(()=>this.textContent='Copy email',2500)}

/* ---------- Skills ---------- */
$('#tools').innerHTML=Object.entries({
 'Languages & foundations':'Python, C, C++, SQL, Data structures, Algorithms, OOP',
 'Machine learning':'scikit-learn, pandas, NumPy, Random Forest, Regression, Clustering, PCA, Cross-validation',
 'Computer vision & edge AI':'OpenCV, YOLOv8, TensorFlow Lite, ONNX, PyZbar, Raspberry Pi',
 'GenAI & backend':'RAG, BM25, watsonx.ai, LangChain, FastAPI, Flask, PostgreSQL, SQLAlchemy, JWT',
 'Embedded systems':'STM32, ESP32, Embedded Linux, UART, SPI, I²C, Modbus RS-485, MQTT, RTSP, TCP/IP',
 'Testing & delivery':'Git, Linux, Docker, GitHub Actions, pytest, Selenium, GDB, Wireshark'
}).map(([k,v])=>'<div class="skill"><h3>'+k+'</h3><div class="chips">'+v.split(', ').map(s=>'<i>'+s+'</i>').join('')+'</div></div>').join('')

/* ---------- Projects ---------- */
let category='All',expanded=false
const icons={Vision:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',Backend:'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',GenAI:'M5 3h10l4 4v14H5zM9 10h6m-6 4h6m-6 4h3',QA:'M3 12l6 6L21 5',Embedded:'M7 7h10v10H7zM10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4'}
const order=[0,1,2,3,4,...projects.map((_,i)=>i).slice(5)]
const more=$('#more'),search=$('.search input'),dialog=$('dialog')
function render(){
  const q=search.value.trim().toLowerCase()
  const matches=order.filter(i=>{const p=projects[i];return(category==='All'||p.c.includes(category))&&[p.n,p.t.join(' '),p.d,p.c.join(' ')].join(' ').toLowerCase().includes(q)})
  $('#list').innerHTML=matches.slice(0,expanded?Infinity:5).map(i=>{const p=projects[i];return '<button class="row" data-i="'+i+'">'+(projectImage(p, 'thumbnail') || '<i class="ico"><svg viewBox="0 0 24 24"><path d="'+(icons[p.c[0]]||'M2 19h20M3 15l6-7 5 4 7-9')+'"/></svg></i>')+'<div class="txt"><b>'+p.n+'</b><span class="metric">'+p.p+'</span><span class="chips">'+p.t.slice(0,4).map(t=>'<i>'+t+'</i>').join('')+'</span></div><em aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></em></button>'}).join('')||'<p class="empty">No matches. Try another tool or category.</p>'
  more.hidden=matches.length<=5
  more.textContent=expanded?'Show fewer':'View all '+matches.length+' projects'
}
for(const c of ['All','AI / ML','Vision','GenAI','Backend','Embedded','QA']){
  const b=document.createElement('button');b.textContent=c;b.setAttribute('aria-pressed',c===category);$('#filters').append(b)
  b.onclick=()=>{$('#filters [aria-pressed=true]').setAttribute('aria-pressed',false);b.setAttribute('aria-pressed',true);category=c;expanded=false;render()}
}
search.oninput=()=>{expanded=false;render()}
more.onclick=()=>{expanded=!expanded;render();if(!expanded)$('#projects').scrollIntoView()}
render()
$('#list').onclick=e=>{
  const row=e.target.closest('.row');if(!row)return
  const p=projects[row.dataset.i]
  $('#detail').innerHTML='<span class="eyebrow">'+p.c.join(' / ')+'</span><h2>'+p.n+'</h2>'+projectImage(p, 'detail-artwork')+'<span class="metric">'+p.p+'</span><p>'+p.d+'</p><div class="flow">'+p.f.map(s=>'<i>'+s+'</i>').join('<span>→</span>')+'</div><ul>'+p.b.map(t=>'<li>'+t+'</li>').join('')+'</ul><div class="chips">'+p.t.map(t=>'<i>'+t+'</i>').join('')+'</div><a class="btn accent" href="https://github.com/PrashantSinghpns/'+p.r+'" target="_blank" rel="noopener">View on GitHub <svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></a>'
  dialog.setAttribute('aria-label',p.n);dialog.showModal();dialog.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav.click()})

/* ---------- Reveal on scroll (transform/opacity only) ---------- */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'})
  document.querySelectorAll('section,footer .wrap').forEach(el=>{el.classList.add('reveal');io.observe(el)})
}
