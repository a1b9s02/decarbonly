(function(){
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const progress=document.querySelector('.top-progress'); const header=document.querySelector('.site-header'); const up=document.querySelector('.page-up');
 let raf=false;
 function onScroll(){if(raf)return;raf=true;requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-window.innerHeight; if(progress)progress.style.width=(max>0?window.scrollY/max*100:0)+'%'; if(header)header.classList.toggle('scrolled',window.scrollY>8);if(up)up.classList.toggle('visible',window.scrollY>550);document.querySelectorAll('[data-parallax]').forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>-150&&r.top<window.innerHeight+150){const shift=(window.innerHeight*.5-(r.top+r.height*.5))*.018;el.style.setProperty('--parallax-shift',shift.toFixed(1)+'px');}});raf=false;});}
 window.addEventListener('scroll',onScroll,{passive:true});onScroll();
 const menu=document.querySelector('.menu-toggle'); const mobile=document.querySelector('.mobile-nav'); if(menu&&mobile){menu.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false');});}
 const items=document.querySelectorAll('.reveal'); if('IntersectionObserver'in window&&!reduced){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(()=>e.target.classList.add('done'),1200);}}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});items.forEach(el=>io.observe(el));}else{items.forEach(el=>el.classList.add('in'));}
 if(!reduced&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('[data-tilt]').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(1000px) rotateY('+(x*3).toFixed(2)+'deg) rotateX('+(-y*2).toFixed(2)+'deg) translateY(-4px)';});el.addEventListener('pointerleave',()=>{el.style.transform='';});});}
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href').slice(1),target=document.getElementById(id);if(target){e.preventDefault();target.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});}}));
 if(up)up.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced?'auto':'smooth'}));
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
})();
