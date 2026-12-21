const d=document, viewer=d.querySelector('#viewer'), shots=[...d.querySelectorAll('.shot')];let current=0;
function show(i){current=(i+shots.length)%shots.length;const img=shots[current].querySelector('img'), big=d.querySelector('#big');big.src=shots[current].href;big.alt=img.alt;d.querySelector('#caption').textContent=img.alt;d.querySelector('#count').textContent=(current+1)+' / '+shots.length;}
shots.forEach((a,i)=>a.addEventListener('click',e=>{if(!viewer.showModal)return;e.preventDefault();show(i);viewer.showModal();}));
d.querySelector('#close').onclick=()=>viewer.close();d.querySelector('#prev').onclick=()=>show(current-1);d.querySelector('#next').onclick=()=>show(current+1);
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1);});
viewer.addEventListener('click',e=>{if(e.target===viewer){const b=viewer.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)viewer.close();}});
const service=d.querySelector('#service'),output=d.querySelector('#output'),message=d.querySelector('#message');
d.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{service.value=a.dataset.service;}));
d.querySelector('#form').addEventListener('submit',e=>{e.preventDefault();const zone=d.querySelector('#zona').value.trim(),detail=d.querySelector('#detalle').value.trim();if(!zone)return;message.value='Hola, quisiera consultar por '+service.value.toLowerCase()+'. El proyecto es en '+zone+'.'+(detail?' '+detail:'');output.hidden=false;message.focus();});
d.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);d.querySelector('#copy-status').textContent='Mensaje copiado.';}catch{message.select();d.querySelector('#copy-status').textContent='Seleccioná y copiá el texto.';}});
