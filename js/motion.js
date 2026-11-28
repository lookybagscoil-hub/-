/* Progressive enhancement. No third-party animation dependency. */
(()=>{
  'use strict';
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const root=document.documentElement;
  const header=document.querySelector('.header');
  if(!header)return;
  const progress=document.createElement('div');
  progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');
  progress.innerHTML='<span></span>';header.append(progress);
  let frame=0;
  function updateScroll(){frame=0;const y=window.scrollY;header.classList.toggle('is-scrolled',y>15);const max=root.scrollHeight-window.innerHeight;progress.firstElementChild.style.transform=`scaleX(${max>0?Math.min(1,Math.max(0,y/max)):0})`;}
  function queueScroll(){if(!frame)frame=requestAnimationFrame(updateScroll);}
  window.addEventListener('scroll',queueScroll,{passive:true});window.addEventListener('resize',queueScroll,{passive:true});updateScroll();
  let observer;
  function show(el){el.classList.remove('motion-pending');el.classList.add('motion-visible');observer?.unobserve(el);}
  function reset(){observer?.disconnect();document.querySelectorAll('.motion-pending,.motion-visible').forEach(el=>el.classList.remove('motion-pending','motion-visible'));root.classList.remove('motion-ready');}
  function setup(){reset();if(reduce.matches)return;root.classList.add('motion-ready');if(!('IntersectionObserver' in window))return;
    observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)show(e.target)}),{threshold:.08,rootMargin:'0px 0px 45px 0px'});
    const targets=document.querySelectorAll('main .section-title,main .category,main .product,main .feature,main .benefits,main .detail-photo,main .detail>div,main .panel,main .toolbar,main .prose');
    targets.forEach(el=>{let i=0;if(el.matches('.product,.category'))i=[...el.parentElement.children].indexOf(el)%4;el.style.setProperty('--reveal-delay',`${Math.max(0,i)*65}ms`);el.classList.add('motion-pending');observer.observe(el);});
  }
  setup();reduce.addEventListener?.('change',setup);
  document.addEventListener('focusin',e=>{const pending=e.target.closest('.motion-pending');if(pending)show(pending);});
  function pop(el){if(!el||reduce.matches)return;el.classList.remove('motion-pop');void el.offsetWidth;el.classList.add('motion-pop');el.addEventListener('animationend',()=>el.classList.remove('motion-pop'),{once:true});}
  document.addEventListener('click',e=>{const fav=e.target.closest('[data-favorite]');if(fav){const id=fav.dataset.favorite;requestAnimationFrame(()=>{const button=[...document.querySelectorAll('[data-favorite]')].find(el=>el.dataset.favorite===id);if(button?.getAttribute('aria-pressed')==='true')pop(button);});}if(e.target.closest('#add-to-cart,[data-qty]'))pop(document.querySelector('#count'));},true);
})();
