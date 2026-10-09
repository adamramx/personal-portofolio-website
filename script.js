const glow=document.querySelector('.cursor-glow');
window.addEventListener('mousemove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const menuBtn=document.getElementById('menuBtn');
const nav=document.getElementById('navLinks');
menuBtn?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  nav.style.display=open?'flex':'';
  if(open){
    nav.style.position='absolute';nav.style.top='78px';nav.style.left='0';nav.style.right='0';
    nav.style.padding='20px';nav.style.background='rgba(7,9,18,.96)';
    nav.style.flexDirection='column';nav.style.gap='18px';nav.style.borderBottom='1px solid rgba(255,255,255,.08)';
  }
});
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');if(innerWidth<=850)nav.style.display='none'}));

document.querySelectorAll('.timeline-content,.skill-card,.cert').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    card.style.transform=`perspective(700px) rotateX(${-(e.clientY-r.top-r.height/2)/40}deg) rotateY(${(e.clientX-r.left-r.width/2)/40}deg) translateY(-3px)`;
  });
  card.addEventListener('mouseleave',()=>card.style.transform='');
});
