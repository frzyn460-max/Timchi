(function(){
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  if(window.lucide)lucide.createIcons();
  // Missing image notice (shows expected file path, no substitute image)
  $$('.img-box img').forEach(img=>{
    const mark=()=>{const b=img.closest('.img-box');b.classList.add('missing');b.dataset.file=img.getAttribute('src');img.style.display='none'};
    if(img.complete&&!img.naturalWidth)mark();else img.addEventListener('error',mark);
  });
  // Hero dots
  const dots=$$('#dots span');let i=0;
  setInterval(()=>{dots[i].classList.remove('on');i=(i+1)%dots.length;dots[i].classList.add('on')},4000);
  // Search filter
  $('#search').addEventListener('input',e=>{
    const q=e.target.value.trim();
    $$('.video,.svc,.sh,.cats a').forEach(el=>{el.style.opacity=!q||el.textContent.includes(q)?'':'.25'});
  });
  // Toast for demo buttons / video click
  const t=$('#toast');let tt;
  const toast=m=>{t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1800)};
  $$('[data-toast]').forEach(b=>b.onclick=()=>toast('این بخش در نسخه نمایشی فعال نیست.'));
  $$('.video').forEach(v=>v.onclick=()=>toast('پخش: '+v.querySelector('h3').textContent));
  // Bottom nav active
  $$('#bnav a').forEach(a=>a.addEventListener('click',()=>{$$('#bnav a').forEach(x=>x.classList.remove('active'));a.classList.add('active')}));
  // Reveal
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
  $$('.reveal').forEach(el=>io.observe(el));
})();
