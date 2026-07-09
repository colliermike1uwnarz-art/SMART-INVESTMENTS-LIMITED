document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('si-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Popping...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Bullseye!';b.style.background='var(--gold)';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background=''},3000)},1500)})}
    // Floating targets + cloud puffs + confetti
    const cv=document.getElementById('target-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const items=[];for(let i=0;i<18;i++){const type=Math.random();items.push({x:type>.5?-20:w+20,y:Math.random()*h,type:type>.7?'target':'cloud',r:type>.7?Math.random()*8+5:Math.random()*15+8,vx:type>.5?(Math.random()*.4+.1):-(Math.random()*.4+.1),vy:(Math.random()-.5)*.1,o:type>.7?Math.random()*.05+.02:Math.random()*.03+.01,phase:Math.random()*Math.PI*2})}
    // confetti
    const confetti=[];for(let i=0;i<20;i++){confetti.push({x:Math.random()*w,y:-Math.random()*100,r:Math.random()*3+1,vy:Math.random()*.5+.2,vx:(Math.random()-.5)*.3,rot:Math.random()*360,rotS:Math.random()*5-2.5,o:Math.random()*.06+.02,color:['239,68,68','245,158,11','14,165,233','34,197,94','168,85,247'][Math.floor(Math.random()*5)]})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.012;
    items.forEach(it=>{it.x+=it.vx;it.y+=it.vy+Math.sin(t+it.phase)*.15;
    if(it.vx>0&&it.x>w+30){it.x=-30;it.y=Math.random()*h}
    if(it.vx<0&&it.x<-30){it.x=w+30;it.y=Math.random()*h}
    const fl=.7+.3*Math.sin(t*2+it.phase);
    if(it.type==='target'){
    ctx.beginPath();ctx.arc(it.x,it.y,it.r,0,Math.PI*2);ctx.strokeStyle=`rgba(239,68,68,${it.o*fl})`;ctx.lineWidth=1.5;ctx.stroke();
    ctx.beginPath();ctx.arc(it.x,it.y,it.r*.5,0,Math.PI*2);ctx.strokeStyle=`rgba(239,68,68,${it.o*fl*.7})`;ctx.lineWidth=1;ctx.stroke();
    ctx.beginPath();ctx.arc(it.x,it.y,2,0,Math.PI*2);ctx.fillStyle=`rgba(239,68,68,${it.o*fl})`;ctx.fill()}else{
    ctx.beginPath();ctx.arc(it.x,it.y,it.r*fl,0,Math.PI*2);ctx.fillStyle=`rgba(255,255,255,${it.o*fl})`;ctx.fill()}});
    confetti.forEach(c=>{c.x+=c.vx;c.y+=c.vy;c.rot+=c.rotS;if(c.y>h+10){c.y=-10;c.x=Math.random()*w}
    const fl=.6+.4*Math.sin(t*3+c.rot*.01);ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.rot*Math.PI/180);
    ctx.fillStyle=`rgba(${c.color},${c.o*fl})`;ctx.fillRect(-c.r,-c.r*.3,c.r*2,c.r*.6);ctx.restore()});
    requestAnimationFrame(dr)}dr()}
});
