// Hero wave — tuned for smooth scrolling:
// fewer dots, fillRect instead of arc paths, capped pixel ratio,
// ~30fps cap, and it only animates while the hero is on screen and the tab is visible.
(()=>{
const canvas=document.querySelector('.hero canvas');if(!canvas)return
const ctx=canvas.getContext('2d',{alpha:true}),motion=document.getElementById('motion')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduce.matches,t=0,last=0,onScreen=true,w=0,h=0,mobile=false,px=0,py=0,dx=0,dy=0,raf=0,palette
const {sin,cos,exp,min,max,PI}=Math
function readPalette(){const s=getComputedStyle(document.documentElement);palette=['--wave-1','--wave-2','--wave-3','--grid'].map(v=>s.getPropertyValue(v).trim())}
function resize(){
  w=canvas.clientWidth;h=canvas.clientHeight;mobile=w<=800
  const r=min(devicePixelRatio||1,1.5)
  canvas.width=Math.round(w*r);canvas.height=Math.round(h*r);ctx.setTransform(r,0,0,r,0,0);draw()}
function draw(){
  ctx.clearRect(0,0,w,h)
  const L=mobile?-w*.05:w*.36,W=w-L,rows=mobile?70:96
  ctx.fillStyle=palette[3]
  for(let x=L+60;x<w;x+=56)for(let y=32;y<h;y+=56){ctx.globalAlpha=.5*min(1,(x-L)/200);ctx.fillRect(x,y,1.5,1.5)}
  for(let j=0;j<rows;j++){
    const z=j/(rows-1),a=z*5+t,step=mobile?5.5:6+z*2
    const peak=.62+.16*sin(z*5+t*.48)+dx*.04
    ctx.fillStyle=palette[z<.28?0:z<.71?1:2]
    const rowAlpha=(.34+.64*sin(PI*z))*(1-.64*z**8), cosA=cos(a)
    for(let i=-8,n=W/step+10;i<n;i++){
      const u=(i*step)/W,x=L+u*W+sin(a+u*7)*W*.043
      const fade=min(1,max(0,(x-L)/W*3.1-.1));if(fade<=0)continue
      const y=h*(.52+.36*z-(.29+.09*cosA)*exp(-((u-peak)**2)/.048)+.14*sin(u*8+z*5.9+t*.42)+.052*sin(14*u-z*4+t*.53)+dy*.05*sin(z*4))
      const s=(mobile?1:1.45)*(.74+1.05*z+.35*cos(9*u+a))*fade
      if(s<.15)continue
      ctx.globalAlpha=fade*rowAlpha;ctx.fillRect(x-s/2,y-s/2,s,s)
    }}
  ctx.globalAlpha=1}
function loop(now){raf=0;if(paused||!onScreen||document.hidden)return
  if(now-last>=32){t+=.011;dx+=(px-dx)*.09;dy+=(py-dy)*.09;draw();last=now}
  raf=requestAnimationFrame(loop)}
function start(){
  motion.innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>'
  motion.setAttribute('aria-label',paused?'Play animation':'Pause animation')
  if(!paused&&onScreen&&!document.hidden&&!raf)raf=requestAnimationFrame(loop)}
motion.onclick=()=>{paused=!paused;start()}
canvas.parentElement.addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect();px=(e.clientX-b.left)/w-.5;py=(e.clientY-b.top)/h-.5},{passive:true})
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(resize,120)},{passive:true})
document.addEventListener('visibilitychange',start)
document.addEventListener('themechange',()=>{readPalette();draw()})
new IntersectionObserver(([e])=>{onScreen=e.isIntersecting;start()}).observe(canvas)
readPalette();resize();start()
})()
