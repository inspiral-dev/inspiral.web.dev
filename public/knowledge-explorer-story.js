
const photos=['/inspiral-app-assets/knowledge-search.webp','/inspiral-app-assets/bounded-capability.webp','/inspiral-app-assets/bounded-cluster.webp']
const views=[
[['Knowledge Explorer',0,[510,158,800,609],[502,120,1810,1047]]],
[['Control',0,[552,503,969,165],[552,495,1695,175],'Applying Bounded AI to specialized tasks and agents according to discretion and control, rather than specialization'],['Inputs',0,[552,663,1035,108],[552,663,1076,108],'Bounded AI’s responsibility-specific input and context boundaries'],['Definition',0,[552,966,970,104],[552,966,1210,104],'Bounded AI’s defining capability: reducing reasoning and execution drift through explicit boundaries']],
[['Capability',1,[944,574,660,128],[946,560,1066,135],'Bounded AI is the organizational capability to reduce drift in AI tasks, AI agents and coordinated workflows by establishing and maintaining explicit boundaries for their inputs, reasoning responsibilities, execution flow, outputs and resource use.'],['Condition',2,[1365,564,660,128],[958,560,1066,135],'Specialization does not determine autonomy: a specialized agent may choose subsequent actions within its assigned bounds, while a specialized task may return its result to a controlled workflow.']],
[['Back to Search Results',1,[47,165,570,188],[42,142,1500,450]]]]
let dlg=document.querySelector('dialog'),stage=document.querySelector('#stage'),img=stage.querySelector("img"),trigger,scale,x,y,angle,drag,active
const frame=document.querySelector('#frame'),highlight=document.querySelector('#highlight'),hint=document.querySelector('#hint')
const failure=dlg.querySelector('#image-error')
const retry=failure.querySelector('button')
const controls=dlg.querySelectorAll('.tools button')
const previewObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){const preview=entry.target;if(!preview.src&&preview.dataset.src)preview.src=preview.dataset.src;previewObserver.unobserve(preview)}
}),{rootMargin:'300px'}):null
let loadVersion=0
const ranks=[1,2,5]
let mq=matchMedia('(min-width:740px)')
document.querySelectorAll('figure').forEach((f,i)=>{
 const shot=f.querySelector('.shot'),nav=f.querySelector('nav'),row=document.createElement('div')
 row.className='row';row.innerHTML='<b>App screenshot</b><button class=open>View full screen ↗</button>';shot.after(row)
 let idx=0
 if(nav)views[i].forEach(([name],j)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>{idx=j;paint()};nav.append(b)})
 function paint(){
 let [name,id,m,d,caption]=views[i][idx],rect=mq.matches?d:m,[l,t,w,h]=rect
 if(i===1)rect=mq.matches?[552,485,1700,583]:[552,485,685,583]
 ;[l,t,w,h]=rect
 let size=[3418,2938,2950][id],pad=i===0?0.07:0.10
 let ratio=h/w*.94+pad
 shot.style.aspectRatio='1/'+ratio
 shot.innerHTML='<span class=crop style="width:94%;left:3%;top:'+50*pad/ratio+'%;aspect-ratio:'+w+'/'+h+'"><img alt="" style="width:'+100*size/w+'%;left:'+-100*l/w+'%;top:'+-100*t/h+'%"></span>'
 shot.href=photos[id]
 const preview=shot.querySelector('img')
 preview.loading=i===0?'eager':'lazy'
 preview.decoding='async'
 if(i===0){preview.fetchPriority='high';preview.src=shot.href}else{preview.dataset.src=shot.href;if(previewObserver)previewObserver.observe(preview)}
 if(i===1){
 const marker=document.createElement('span')
 marker.style.cssText='position:absolute;left:0;width:100%;border-left:5px solid #137364;background:#16836515;top:'+100*[83,183,483][idx]/583+'%;height:17.15%'
 shot.firstChild.append(marker)
 }
 shot.firstChild.style.maskImage=(!mq.matches&&i<2)?'linear-gradient(90deg,black 84%,transparent)':'none'
 const label=i===1?'Rank '+ranks[idx]:i===2?(idx?'Condition · Node 2':'Capability · Node 1'):name
 if(nav){row.firstChild.textContent=label;[...nav.children].forEach((b,j)=>b.setAttribute('aria-pressed',idx===j));f.querySelector('p').textContent=caption}
 shot.setAttribute('aria-label','Enlarge '+name+' screenshot')
 row.lastChild.onclick=shot.onclick=e=>{
 if(e.currentTarget===shot && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey))return
 e.preventDefault()
 trigger=e.currentTarget
 img.alt=caption||name
 active=rect
 let mark
 if(i===1){
   const top=568+100*(ranks[idx]-1)
   const width=Math.min([1700,1070,1260][idx],Math.max(490,innerWidth*1.64))
   active=[552,top,width,100]
   mark=[554,top,2798,100]
 }else if(i===2){
   const width=Math.min(2710,Math.max(490,innerWidth*1.68))
   active=[115,idx?727:719,width,idx?103:144]
   mark=[idx?132:120,idx?697:707,2720,idx?224:256]
 }
 hint.textContent=caption?label+' · '+caption:'Drag or use arrow keys to pan · Esc to close'
 hint.tabIndex=caption?0:-1
 async function loadScreenshot(){
   const version=++loadVersion
   failure.hidden=true
   stage.hidden=false
   highlight.hidden=true
   img.style.visibility='hidden'
   controls.forEach((button,index)=>button.disabled=index<4)
   img.src=photos[id]
   if(!dlg.open)dlg.showModal()
   hint.scrollTop=0
   stage.focus()
   try{
     await img.decode()
   }catch{
     if(!dlg.open || version!==loadVersion)return
     img.removeAttribute('src')
     stage.hidden=true
     failure.hidden=false
     retry.focus()
     return
   }
   if(!dlg.open || version!==loadVersion)return
   controls.forEach(button=>button.disabled=false)
   const preview=shot.querySelector('img')
   if(!preview.naturalWidth)preview.src=preview.dataset.src||photos[id]
 if(mark){
   let [a,b,c,d]=mark
   Object.assign(highlight.style,{left:a/img.naturalWidth*100+'%',top:b/img.naturalHeight*100+'%',width:c/img.naturalWidth*100+'%',height:d/img.naturalHeight*100+'%'})
   highlight.hidden=false
 }
   img.style.visibility='visible'
   reset(true)
 }
 retry.onclick=loadScreenshot
 loadScreenshot()
 }
 }
 mq.addEventListener('change',paint);paint()
})
const loadVisiblePreviews=()=>document.querySelectorAll('.shot img[data-src]').forEach(preview=>{
 const rect=preview.getBoundingClientRect()
 if(rect.bottom>-300&&rect.top<innerHeight+300&&!preview.src)preview.src=preview.dataset.src
})
addEventListener('scroll',loadVisiblePreviews,{passive:true})
requestAnimationFrame(loadVisiblePreviews)
// Keep the requested centre in image coordinates. Only constrain the rendered offset.
let centerX=0,centerY=0,alignEvidence=false
function reset(crop=false){
 alignEvidence=crop && !highlight.hidden
 angle=centerX=centerY=0
 scale=1
 if(crop){
  const [l,t,w,h]=active
  scale=Math.max(1,Math.min(stage.clientWidth/w,stage.clientHeight/h)/base()*.96)
  centerX=img.naturalWidth/2-l-w/2
  centerY=img.naturalHeight/2-t-h/2
 }
 draw()
}
function base(){return Math.min(stage.clientWidth/(angle%180?img.naturalHeight:img.naturalWidth),stage.clientHeight/(angle%180?img.naturalWidth:img.naturalHeight))}
function draw(panning=false){
 if(!img.naturalWidth||!stage.clientHeight||!stage.clientWidth)return
 const unit=base()*scale,w=img.naturalWidth*unit,h=img.naturalHeight*unit
 const clamp=(v,k)=>Math.sign(v)*Math.min(Math.abs(v),Math.max(0,k/2))
 // Keep the start of the selected row in view along the rotated reading axis.
 // Manual pan takes over until a new screenshot is opened.
 const extent=angle%180?stage.clientHeight:stage.clientWidth
 const shift=alignEvidence?Math.max(0,active[2]*unit/2-extent*.48):0
 const dx=angle===0?shift:angle===180?-shift:0
 const dy=angle===90?shift:angle===270?-shift:0
 x=clamp(panning?x:centerX*unit+dx,(angle%180?h:w)-stage.clientWidth)
 y=clamp(panning?y:centerY*unit+dy,(angle%180?w:h)-stage.clientHeight)
 if(panning){alignEvidence=false;centerX=x/unit;centerY=y/unit}
 Object.assign(frame.style,{height:h+'px',width:w+'px',left:(stage.clientWidth-w)/2+x+'px',top:(stage.clientHeight-h)/2+y+'px',transform:'rotate('+angle+'deg)'})
}
function zoom(n){scale=Math.min(40,Math.max(1,scale*n));draw()}
function rotate(){angle=(angle+90)%360;[centerX,centerY]=[-centerY,centerX];draw()}
let actions=[()=>zoom(1/1.4),()=>zoom(1.4),()=>reset(),rotate,()=>dlg.close()]
controls.forEach((b,i)=>b.onclick=()=>{actions[i]();if(dlg.open)stage.focus()})
dlg.onclose=()=>{if(!dlg.open)trigger.focus({preventScroll:true})}
stage.onpointerdown=e=>{drag=[e.clientX-x,e.clientY-y];stage.setPointerCapture(e.pointerId)}
stage.onpointermove=e=>{if(drag){x=e.clientX-drag[0];y=e.clientY-drag[1];draw(true)}}
stage.onlostpointercapture=()=>drag=null
stage.onwheel=e=>{if(!e.ctrlKey){e.preventDefault();zoom(e.deltaY>0?1/1.2:1.2)}}
dlg.onkeydown=e=>{if(controls[0].disabled)return;if(e.target===hint&&e.key.startsWith("Arrow"))return;if(e.ctrlKey||e.metaKey)return;let f={'+':actions[1],'=':actions[1],'-':actions[0],'0':actions[2],r:rotate,ArrowUp:()=>y-=48,ArrowDown:()=>y+=48,ArrowLeft:()=>x-=48,ArrowRight:()=>x+=48}[e.key];if(f){e.preventDefault();f();if(e.key.startsWith("Arrow"))draw(true)}}
new ResizeObserver(()=>{if(dlg.open&&img.naturalWidth)draw()}).observe(stage)
