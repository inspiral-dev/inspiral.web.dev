
const modal=document.querySelector('dialog'),box=document.querySelector('#view'),stage=box.querySelector('.stage'),photo=stage.querySelector('img')
let area, center, zoom, width, height, drag, rotation=0
photo.draggable=false
const reading=document.querySelector('#reading')
// Fractions of each original capture: center x/y, target width and optional minimum visible height.
function focusRegion(img){
 if(img.closest('.ready'))return [301/690,203/418,302/690,184/418]
 if(img.closest('.passages'))return [340/922,112/442,680/922,224/442]
 if(img.closest('.outcome'))return [390/1148,.5,780/1148]
 return null
}
function fitWidth(){
 const ratio=photo.naturalHeight/photo.naturalWidth
 return Math.min(width/(rotation%2?ratio:1),height/(rotation%2?1:ratio))
}
function baseWidth(fit){
 if(!area)return fit
 const ratio=photo.naturalHeight/photo.naturalWidth
 const widthLimit=width/(rotation%2?(area[3]||1)*ratio:area[2])
 const heightLimit=height/(rotation%2?area[2]:(area[3]||1)*ratio)
 return Math.max(fit,Math.min(photo.naturalWidth,widthLimit,heightLimit))
}
function project(point){
 return [point, {x:1-point.y,y:point.x}, {x:1-point.x,y:1-point.y}, {x:point.y,y:1-point.x}][rotation]
}
function unproject(point){
 return [point, {x:point.y,y:1-point.x}, {x:1-point.x,y:1-point.y}, {x:1-point.y,y:point.x}][rotation]
}
function draw(){
 if(!modal.open)return
 width=box.clientWidth
 height=box.clientHeight
 const fit=fitWidth()
 const base=baseWidth(fit)
 photo.width=Math.floor(Math.max(fit,base*zoom))
 photo.height=Math.floor(photo.width*photo.naturalHeight/photo.naturalWidth)
 stage.style.width=(rotation%2?photo.height:photo.width)+'px'
 stage.style.height=(rotation%2?photo.width:photo.height)+'px'
 photo.style.transform=`translate(-50%,-50%) rotate(${rotation*90}deg)`
 const visible=project(center)
 box.scrollTo(visible.x*stage.clientWidth-width/2,visible.y*stage.clientHeight-height/2)
 box.style.cursor=box.scrollWidth>width||box.scrollHeight>height?'grab':'auto'
}
function remember(){
 if(!modal.open||width!==box.clientWidth||height!==box.clientHeight)return
 // Keep the requested center when the browser clamps a scroll at an edge.
 const visible=project(center)
 for(const [axis,size,offset,extent] of [['x',stage.clientWidth,box.scrollLeft,width],['y',stage.clientHeight,box.scrollTop,height]]){
   const expected=Math.max(0,Math.min(size-extent,visible[axis]*size-extent/2))
   if(size>extent && Math.abs(offset-expected)>1)visible[axis]=(offset+extent/2)/size
 }
 center=unproject(visible)
}
function adjust(factor){
 remember()
 if(!factor){area=null;center={x:.5,y:.5};zoom=1}
 else{
   const fit=fitWidth()
   const base=baseWidth(fit)
   zoom=Math.min(10,Math.max(fit/base,photo.width*factor/base))
   if(zoom*base<=fit+1){area=null;zoom=1;center={x:.5,y:.5}}
 }
 draw()
}
function rotate(){
 remember()
 const currentWidth=photo.width
 rotation=(rotation+1)%4
 zoom=currentWidth/baseWidth(fitWidth())
 draw()
}
box.addEventListener('scroll',remember)
new ResizeObserver(()=>{if(modal.open&&(width!==box.clientWidth||height!==box.clientHeight))draw()}).observe(box)
box.onpointerdown=e=>{
 if(e.pointerType==='touch'||e.button!==0||box.style.cursor!=='grab')return
 box.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY}
 box.style.cursor='grabbing'
 box.focus()
 e.preventDefault()
}
box.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return
 box.scrollBy(drag.x-e.clientX,drag.y-e.clientY)
 drag.x=e.clientX
 drag.y=e.clientY
 remember()
}
box.onlostpointercapture=()=>{drag=null;box.style.cursor='grab'}
modal.onclose=()=>{drag=null}
function loadPreview(button){
 for(const img of button.querySelectorAll('img[data-src]')){
  img.src=img.dataset.src
  delete img.dataset.src
 }
}
const previews='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){
  loadPreview(entry.target)
  previews.unobserve(entry.target)
 }
},{rootMargin:'120px 0px'}):null
for(const b of document.querySelectorAll('.pic')){
if(previews)previews.observe(b)
else loadPreview(b)
b.addEventListener('focus',()=>loadPreview(b))
const i=b.querySelector('img')
const link=b.nextElementSibling
link.textContent='View full screen ↗'
const error=document.createElement('div')
error.className='image-error'
error.hidden=true
error.setAttribute('role','status')
const retry=document.createElement('button')
retry.type='button'
retry.textContent='Retry image'
error.append('Image unavailable. ',retry)
link.after(error)
function failed(){
 error.hidden=false
 link.textContent='Open original image ↗'
}
i.addEventListener('error',failed)
if(i.hasAttribute("src")&&i.complete&&!i.naturalWidth)failed()
const open=async e=>{
 if(e.currentTarget===link&&(!error.hidden||e.ctrlKey||e.metaKey||e.shiftKey))return
 e.preventDefault()
 loadPreview(b)
 photo.src=i.src
 photo.alt=i.alt
 try{await photo.decode()}catch{failed();return}
 if(!error.hidden){
   i.removeAttribute('srcset')
   i.src=photo.src
   link.textContent='View full screen ↗'
   if(document.activeElement===retry)b.focus({preventScroll:true})
   error.hidden=true
 }
 area=focusRegion(i)
 center=area?{x:area[0],y:area[1]}:{x:.5,y:.5}
 zoom=1
 rotation=0
 reading.textContent=i.closest('.outcome')?document.querySelector('#outcome-wording').textContent:i.closest('.passages')?'Passage 1 · Governing theme: Understanding':''
 reading.hidden=!reading.textContent
 modal.showModal()
 reading.scrollTop=0
 box.focus()
 draw()
}
b.addEventListener('click',open)
link.addEventListener('click',open)
retry.addEventListener('click',open)
}
document.querySelectorAll('dialog nav button').forEach((b,i)=>b.onclick=()=>{if(i===4)return modal.close();if(i===3)return rotate();adjust([1/1.5,0,1.5][i])})
modal.onkeydown=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return
 if(e.target===reading && ['ArrowDown','ArrowUp'].includes(e.key))return
 const step={ArrowLeft:[-48,0],ArrowRight:[48,0],ArrowUp:[0,-48],ArrowDown:[0,48]}[e.key]
 if(step){e.preventDefault();box.scrollBy(...step);remember()}
 if(['+','=','-','0'].includes(e.key)){e.preventDefault();adjust(e.key==='0'?0:e.key==='-'?1/1.5:1.5)}
 if(e.key.toLowerCase()==='r'){e.preventDefault();rotate()}
}
const record=document.getElementById('recorded-problem')
function revealProblem(){
 record.parentElement.open=true
 record.focus({preventScroll:true})
 record.scrollIntoView({block:'start'})
}
const recordedLink = document.querySelector('a[href="#recorded-problem"]')
if (recordedLink) recordedLink.addEventListener('click',revealProblem)
if(record&&location.hash==='#recorded-problem')revealProblem()

const inventoryFocus = document.querySelector('.focus')
const inventoryImage = document.querySelector('.inventory img')
if (inventoryFocus && inventoryImage) {
  const caption=inventoryFocus.closest('figure').querySelector('figcaption')
  const descriptions=[caption.textContent,'Bounded AI is one of three business sources.','Source passage 1 is selected in Bounded AI.','Source passage 1 includes 20 claims and 20 propositions.']
  caption.setAttribute('aria-live','polite')
  inventoryFocus.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => {
      inventoryFocus.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)))
      if(index)inventoryImage.removeAttribute('srcset')
      inventoryImage.parentElement.dataset.region=String(index)
      caption.textContent=descriptions[index]
    })
  })
}
