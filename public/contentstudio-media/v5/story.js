const $=s=>document.querySelector(s),url=id=>'/contentstudio-media/v5/'+id+'.webp',wide=matchMedia('(min-width:740px)')
const loadImage=img=>{if(!img) return;if(img.dataset.srcset){img.srcset=img.dataset.srcset;img.removeAttribute('data-srcset')}if(img.dataset.sizes){img.sizes=img.dataset.sizes;img.removeAttribute('data-sizes')}if(img.dataset.src){img.src=img.dataset.src;img.removeAttribute('data-src')}}
let loadNow=true
const layer=([id,[x,y,w,h],m,d])=>{
let [l,t,width,r]=wide.matches?d:m
const srcset=`${url(id).replace('.webp','-800.webp')} 800w, ${url(id).replace('.webp','-1600.webp')} 1600w, ${url(id)} 3452w`
const base=url(id).replace('.webp',wide.matches?'-1600.webp':'-800.webp')
const image=loadNow?'src="'+base+'" srcset="'+srcset+'" sizes="(max-width: 739px) 100vw, 1600px"':'data-src="'+base+'" data-srcset="'+srcset+'" data-sizes="(max-width: 739px) 100vw, 1600px"'
return '<span class="layer" style="left:'+l+'%;top:'+t*(wide.matches?1.47:1)+'%;width:'+width+'%;aspect-ratio:'+w+'/'+h+';transform:rotate('+r+'deg)"><img alt="" draggable="false" '+image+' style="width:'+60000/w+'%;left:'+-100*x/w+'%;top:'+-100*y/h+'%"></span>'}
// One frame per panel keeps controls in place when switching evidence.
const shapes={
 hero:[1.2,1.52], start:[2.55,1.05], reader:[1,1.45],
 article:[1.6,1.53], review:[1.9,1.47], grounding:[1.45,1.46],
 context:[1.04,1.47], approval:[2.15,1.45], trace:[2.28,2.24]
}
const renderers=[]
document.querySelectorAll('[data-story-scenes] section').forEach((el,i)=>{
const key=el.id,items=JSON.parse(el.dataset.items)
const detailName=key==='start'?'Workflow map':key==='approval'?'Recorded evidence':null
const figure=el.querySelector('figure')
if(!figure.querySelector('.art')){
 const controls=figure.querySelector('template').content.cloneNode(true)
 if(!i)controls.querySelector('.under').before(controls.querySelector('.art'))
 figure.prepend(controls)
}
let art=el.querySelector('.art'),opts=[...el.querySelectorAll('.options button')],idx=0
function sizeFrame(name,c){
 const large=wide.matches
 let ratio=shapes[key]?.[large?1:0]
 if(key==='questions')ratio=c[2]/c[3]
 if(key==='start'&&name==='Create Asset')ratio=large?2.1:1.55
 if(key==='start'&&name==='Handoff')ratio=large?1.55:1.15
 if(key==='start'&&name==='Proposal')ratio=large?1.3:1.15
 if(key==='trace'&&name==='Source')ratio=large?1.6:1.12
 if(!large&&key==='trace'&&name!=='Source')ratio=.9*c[2]/c[3]
 if(key==='approval'&&name==='Approval')ratio=large?1.5:1.55
 if(!large&&key==='approval'&&name==='References')ratio=1.1
 if(!large&&key==='context'&&name==='Context')ratio=1.55
 if(!large&&key==='article')ratio=1.48
 art.style.setProperty('--ratio',ratio)
}
function paint(reserveOnly=false){
loadNow=i===0||el.dataset.loaded==='true'
let [name,id,note,c,m,d,extra]=items[idx]
opts.forEach((o,k)=>o.setAttribute('aria-pressed',idx===k))
art.setAttribute('aria-label','View full screen. '+note)
// The first Review is already rendered with responsive layers.
if(!i && !idx && art.querySelector('.initial-review'))return
// Set the selected control, caption and final crop geometry before lazy loading.
// The selected Approval control also determines the mobile frame width.
const caption=figure.querySelector('figcaption:not(.screenshot-label)')
if(caption){
 caption.hidden=idx===0 && caption.hasAttribute('data-hide-first')
 const text=name==='Overview'
  ? wide.matches?'The recorded path runs through meaning, knowledge clusters and downstream content. View full screen to inspect the complete network.':'The recorded path continues from proposals to articles. View full screen and pan to inspect the complete network.'
  : note
 if(caption.textContent!==text)caption.textContent=text
}
if(!wide.matches){
 if(name==='Handoff')c=[4,32,217,169]
 if(key==='hero'&&name==='Passage')m=[14,6,72,-2]
 if(key==='hero'&&name==='Source map')m=[8,5,84,-2]
 if(key==='hero'&&name==='Review'){c=[36,32,300,115];m=[3,7,94,0];extra=[210,[385,182,171,106],[10,35,85,0],[48,21,48,0]]}
 if(key==='reader'&&name==='Audience'){c=[221,95,73,100];m=[15,1,70,-2]}
 if(key==='context'&&name==='Context'){c=[389,132,114,67];m=[2,5,96,0]}
 if(key==='approval'&&name==='Approval'){
  c=[383,311,177,35];m=[1,6,98,0]
  extra=[380,[170,291,110,37],[5,44,90,1]]
 }
 if(key==='review'){
  c=name==='Revision required'?[368,167,64,32]:[368,166,64,26]
  m=[7,8,86,-1]
 }
 if(key==='grounding'){c=[523,90,72,65];m=[15,5,70,-2]}
 if(key==='approval'&&name==='References'){c=[449,55,147,145];m=[6,3,88,-1]}
}
if(name==='Review'&&wide.matches)c=[36,32,345,315]
if(name==='Source map'&&wide.matches)c=[196,132,277,168]
// Zoom into the top of the original capture, keeping the browser and article together.
if(key==='article'){
 c=name==='Article v3'?[0,0,324,184]:[52,0,512,304]
 if(!wide.matches){
  c=name==='Article v3'?[0,0,301,184]:[68,36,439,270]
 }
}
if(key==='trace'&&!wide.matches){
 if(name==='Lineage')c=[0,320,380,129]
 if(name==='Cluster')c=[0,94,305,114]
 if(name==='Article'){c=[0,0,442,164];m=[3,0,94,-1]}
}
sizeFrame(name,c)
if(key==='questions'&&name==='Explain Agent'&&!wide.matches){
 // Reserve both grid rows and their gap. The images keep data-src until visible.
 const excerpts=[[438,38,158,53],[438,174,158,82]]
 art.innerHTML=excerpts.map(frame=>layer([id,frame,m,d])).join('')
 art.style.aspectRatio='auto'
 return
}
if(reserveOnly)return
if(key==='start'&&name==='Overview'){
 // Focus the downstream path in the page; Fit retains the complete recorded network.
 art.innerHTML=wide.matches
  ?layer([id,[200,143,340,190],[3,7,94,-1.5],[3,5,94,-1.5]])
  :layer([id,[400,160,145,155],[3,7,94,-1.5],[3,5,94,-1.5]])
 art.style.aspectRatio=wide.matches?'1.55':'1.15'
}else if(key==='approval'&&name==='Approval'){
 art.innerHTML=layer([id,c,m,d])+layer(extra)
 art.style.aspectRatio=''
}else{
 art.innerHTML=layer([id,c,m,d])+(extra&&(!wide.matches||extra[3])?layer(extra):'')
 art.style.aspectRatio=''
}
if(detailName){
 art.setAttribute('aria-label',note)
 Array.from(art.children).forEach((part,index)=>{
  const button=document.createElement('button')
  button.className='layer'
  button.style.cssText=part.style.cssText
  button.setAttribute('aria-label','View full screen. '+(name==='Approval'&&index===1?'Article and lineage verified live':name==='Delivery'&&index===1?'Article and lineage verified live':name==='Delivery'?'Publication requested':name==='Overview'&&index===1&&!wide.matches?'Article status':index?detailName:name==='Overview'?'Content overview':name))
  button.append(part.firstElementChild)
  part.replaceWith(button)
 })
}
}
opts.forEach((o,k)=>o.onclick=()=>{
 idx=k
 el.dataset.loaded='true'
 paint()
 if(key==='questions'&&k>0){
  // Reveal the composer without scrolling the selected control out of view.
  const bottom=art.getBoundingClientRect().bottom+16
  const available=o.getBoundingClientRect().top-(document.querySelector('.site-header')?.offsetHeight||0)-12
  const shift=Math.min(bottom-innerHeight,available)
  if(shift>0)window.scrollBy({top:shift,behavior:'instant'})
 }
})
art.onclick=el.querySelector('.open').onclick=e=>{
 const inset=e.target.closest('.layer:nth-child(2)')
 let item=items[idx]
 if(inset&&item[0]==='Review')item=items[2]
 if(inset&&item[0]==='Approval')item=['Verified live',380,'The delivery record confirms the Article and its lineage were verified live.',[170,291,110,37]]
 if(inset&&item[0]==='Delivery')item=['Verified live',380,'The delivery record confirms the Article and its lineage were verified live.',[170,291,110,37]]
 const trigger=e.target.closest('button')
 if(trigger)openFrame(item,trigger,inset)
}
renderers.push(paint)
paint(i>0)
figure.querySelector('.recordings')?.remove()
})
const sections=[...document.querySelectorAll('[data-story-scenes] section')]
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(!entry.isIntersecting)return
  const section=entry.target.closest("section")
  const index=sections.indexOf(section)
  if(index>0)renderers[index]()
  section.dataset.loaded='true'
  entry.target.querySelectorAll('img[data-src]').forEach(loadImage)
  observer.unobserve(entry.target)
 }),{rootMargin:'180px 0px'})
 sections.slice(1).forEach(section=>observer.observe(section.querySelector(".art")))
}else sections.slice(1).forEach((section,index)=>{renderers[index+1]();section.dataset.loaded='true';section.querySelectorAll('img[data-src]').forEach(loadImage)})
wide.onchange=()=>renderers.forEach(fn=>fn())
const dlg=$('dialog'),stage=$('#stage'),img=$('#stage img'),note=$('#note')

let factor=1,angle=0,x=0,y=0,drag,from,anchorX=0,anchorY=0
let initialFrame, opening, returnArt, returnIndex
// Keep the intended center in image units. Clamping at an edge only changes
// what can be displayed, never the point the next zoom or rotation follows.
function draw(panning=false){
const W=stage.clientWidth,H=stage.clientHeight,a=img.naturalWidth,b=img.naturalHeight
if(!a||!W||!H)return
if(initialFrame)initialFrame(W,H)
const side=angle%180!==0,fit=Math.min(W/(side?b:a),H/(side?a:b))*factor
const scale=a*fit
const mx=Math.max(0,((side?b:a)*fit-W)/2),my=Math.max(0,((side?a:b)*fit-H)/2)
const clamp=(value,limit)=>Math.min(limit,Math.max(-limit,value))
// Returning to the initial scale restores the full evidence, until the user pans.
const restore=opening && Math.abs(factor-opening.factor)<1e-8
x=clamp(panning?x:(restore?opening.x:anchorX)*scale,mx)
y=clamp(panning?y:(restore?opening.y:anchorY)*scale,my)
// A tall phone may need empty space below the panel to keep browser tabs offscreen.
if(!panning && restore && !angle && opening.panelTop!=null)y=(b*fit-H)/2-opening.panelTop*scale
if(panning){opening=null;anchorX=x/scale;anchorY=y/scale}
Object.assign(img.style,{width:a*fit+'px',height:b*fit+'px',left:(W-a*fit)/2+x+'px',top:(H-b*fit)/2+y+'px',transform:'rotate('+angle+'deg)'})
}
function fit(){initialFrame=opening=null;factor=1;anchorX=anchorY=angle=0;draw()}
async function openFrame(item,el,inset){
from=el
returnArt=el.closest('.art')
returnIndex=returnArt ? Array.from(returnArt.children).indexOf(el) : -1
const preview=el.closest('figure').querySelector('img').clientWidth
img.alt=item[2];note.textContent=item[2]+' Drag to pan. Fit shows the whole screen.';img.style.visibility='hidden';img.src=url(item[1])
initialFrame=opening=null;dlg.showModal();$('#caption').open=parseFloat(getComputedStyle(document.documentElement).fontSize)<24;stage.focus();note.scrollTop=0;drag=null
await img.decode()
if(!dlg.open||from!==el)return
const ratio=img.naturalHeight/img.naturalWidth
initialFrame=(W,H)=>{
const [name,id,,[left,top,w,h]]=item
// Trim only the outer gutters on phones so every line and the composer fit horizontally.
if(name==='Ask ContentStudio'||name==='Follow-up questions'){
 const base=Math.min(W,H/ratio)
 const width=Math.max(base,Math.min(img.naturalWidth,wide.matches?W:W*1.07))
 factor=width/base
 angle=0
 anchorX=0
 anchorY=Math.max(0,(width*ratio-H)/(2*width))
 opening={factor,x:anchorX,y:anchorY}
 return
}
const targets={'Review':[168,66,273],'Published':[285,90,448],'Create Asset':[530,86,145],'Overview':[300,225,470],'Article status':W<800?[450,185,190]:[430,110,Math.max(230,140*W/H)],'Workflow map':[401,230,Math.max(256,118*W/H)],'Article context':[471,204,Math.max(178,122*W/H)],'Condition':[471,269,155],'Delivery':[225,139,Math.max(122,50*W/H)],'Verified live':[225,310,Math.max(122,50*W/H)],'Live Article':[286,100,440],'References':[522,107,148],'Lineage':[244,420,465],'Cluster':[160,192,310],'Article':W>=740?[410,265,Math.max(450,.52*W)]:[430,125,360],'Source map':W<740?[383,217,Math.max(171,162*W/H)]:[337,217,Math.max(275,162*W/H)],'Running':[556,130,110],'Assessed':[556,130,110],'Earlier hold':[472,317,164],'Proposal':[471,195,164],'Passage':[471,239,167],'Source':[471,190,166]}
if(name==='Overview'&&W<740)targets.Overview=W<360?[460,300,125]:[470,300,145]
// Fit the recorded evidence in both axes, independent of the inline crop's scale.
// Use the same coordinate system as the preview, with a tighter portrait focus.
// Limit initial magnification of small panels to the original image resolution.
const panelBounds={
 'Audience':W<740?[222,95,73,95]:[221,95,147,106],
 'Context':W<740?[386,116,119,129]:[383,96,176,192],
 'Source':id==='article-hero-original'?[485,325,115,104]:null,
 'Explain Agent':item[3]
}[name]
const evidenceBounds=panelBounds||{
 'Revision required':W<740?[368,167,64,32]:[366,153,156,64],
 'Rechecked':W<740?[368,166,64,26]:[366,153,156,64],
 'Approval':[383,311,177,35],
 'Article v3':item[3],
 'Opening':item[3]
}[name]
if(evidenceBounds){
 const [x0,y0,width,height]=evidenceBounds
 const span=Math.max(width,height*W/H)*1.025
 targets[name]=[x0+width/2,y0+height/2,panelBounds?Math.max(span,600*W/img.naturalWidth):span]
}
const [cx,cy,span]=targets[name]||[left+w/2,top+h/2,w]
const base=Math.min(W,H/ratio)
const useTarget=evidenceBounds||['Overview','Article status','Workflow map','Article context','Delivery','Source map'].includes(name)
const size=useTarget?W*600/span:Math.max(preview*1.12,W*600/span,base*1.05)
factor=size/base
angle=0
// These controls sit near the edge of a much wider recorded screen.
const [ax,ay]=name==='Approval'?[526,334]:
 name==='Article v3'?[123,133]:
 name==='Opening'?[208,149]:
 name==='Lineage'?[148,364]:
 name==='Cluster'?[119,141]:
 name==='Create Asset'?[572,71]:
 name==='Source'&&id==='article-hero-original'?[548,409]:[cx,cy]
anchorX=.5-ax/600
anchorY=ratio/2-ay/600
// Use the full evidence rectangle on open and the control on enlargement.
opening={factor,x:.5-cx/600,y:ratio/2-cy/600}
if(name==='Explain Agent')opening.panelTop=(top+1)/600
}
draw();img.style.visibility='visible'
}
dlg.onclose=()=>{
 // Crossing the layout breakpoint rebuilds the image buttons.
 const trigger=from.isConnected?from:returnArt?.children[returnIndex] || returnArt?.closest('figure').querySelector('.open')
 trigger?.focus({preventScroll:true})
 // Wait for the dialog scroll lock to clear and the resized page to settle.
 requestAnimationFrame(()=>{
  if(!trigger || document.activeElement!==trigger || dlg.open)return
  const bounds=trigger.getBoundingClientRect()
  const headerBottom=document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0
  if(bounds.top<headerBottom+6 || bounds.bottom>innerHeight-6){
   const center=(innerHeight+headerBottom)/2
   window.scrollBy({top:bounds.top+bounds.height/2-center,behavior:'instant'})
  }
 })
 drag=null
}
function zoom(n){
 initialFrame=null
 factor=Math.max(1,Math.min(36,factor*n))
 draw()
}
function rotate(){
 initialFrame=null
 angle=(angle+90)%360
 const oldX=anchorX
 anchorX=-anchorY
 anchorY=oldX
 if(opening)opening={factor:opening.factor,x:-opening.y,y:opening.x}
 draw()
}
const actions=[()=>zoom(1/1.5),()=>zoom(1.5),fit,rotate,()=>dlg.close()]
document.querySelectorAll('.bar button').forEach((b,i)=>b.onclick=()=>{actions[i]();if(dlg.open)stage.focus()})
stage.onkeydown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return
let f={'-':actions[0],'+':actions[1],'=':actions[1],0:fit,r:rotate,ArrowRight:()=>x+=45,ArrowLeft:()=>x-=45,ArrowUp:()=>y-=45,ArrowDown:()=>y+=45}[e.key]
if(f){initialFrame=null;e.preventDefault();f();if(e.key.startsWith("Arrow"))draw(true)}}
stage.onpointerdown=e=>{stage.setPointerCapture(e.pointerId);drag={px:e.clientX,py:e.clientY,x,y,moved:false}}
stage.onpointermove=e=>{
 if(!drag)return
 const dx=e.clientX-drag.px,dy=e.clientY-drag.py
 if(!drag.moved&&Math.hypot(dx,dy)<5)return
 drag.moved=true
 initialFrame=null
 x=drag.x+dx;y=drag.y+dy;draw(true)
}
stage.onlostpointercapture=()=>drag=null
stage.ondblclick=()=>factor>1?fit():zoom(3)
stage.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0 ? 1/1.2 : 1.2)}
new ResizeObserver(()=>draw()).observe(stage)
