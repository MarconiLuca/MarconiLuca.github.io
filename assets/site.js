
document.querySelectorAll('.menu').forEach(btn=>btn.addEventListener('click',()=>{
 const nav=document.querySelector('.navlinks'); nav.classList.toggle('open');
 btn.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false');
}));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
 const f=btn.dataset.filter;
 document.querySelectorAll('.pub-row').forEach(r=>r.classList.toggle('hidden',f!=='all' && r.dataset.type!==f));
 document.querySelectorAll('.pub-group').forEach(g=>{
   const visible=[...g.querySelectorAll('.pub-row')].some(r=>!r.classList.contains('hidden'));
   g.style.display=visible?'block':'none';
 });
}));
