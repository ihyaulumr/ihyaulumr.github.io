/* =============== LOADING SCREEN =============== 
   ✏️ EDIT: MIN = durasi minimal (ms), MAX = batas tunggu */
(()=>{
 const el=document.getElementById('iur'),q=s=>el.querySelector(s),root=document.documentElement;
 const MIN=1600,MAX=8000,start=performance.now(),old=root.style.overflow;
 let loaded=document.readyState==='complete',v=0,last=start;
 root.style.overflow='hidden';
 addEventListener('load',()=>loaded=true);
 function tick(now){
  const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
  const age=now-start,imgs=[...document.images].filter(i=>i.loading!=='lazy');
  const real=imgs.length?imgs.filter(i=>i.complete).length/imgs.length:1;
  const target=(loaded||age>MAX)?100:20+real*70;
  v=Math.min(target,v+dt*(100000/MIN)*(1-.4*v/100),age/MIN*100);
  const n=Math.floor(v),x=v*1.3;
  q('.fill').style.clipPath=`polygon(0 0,${x}% 0,${x-30}% 100%,0 100%)`;
  q('.num').textContent=n+'%';q('.bar').style.transform=`scaleX(${v/100})`;el.setAttribute('aria-valuenow',n);
  if(v<100)return requestAnimationFrame(tick);
  el.classList.add('full');
  setTimeout(()=>{el.classList.add('out');root.style.overflow=old},450);
  setTimeout(()=>{el.remove();dispatchEvent(new Event('iur:selesai'))},1300);
 }
 requestAnimationFrame(tick);
})();
