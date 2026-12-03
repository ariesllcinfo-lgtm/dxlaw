(()=>{'use strict';
 if(!('IntersectionObserver'in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const seen=new WeakSet();const io=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const el=entry.target;el.classList.add('dls-enter');if(el.matches('main section h2:not(#slide-title)'))el.classList.add('dls-section-heading');io.unobserve(el)}},{threshold:.06,rootMargin:'0px 0px -4% 0px'});
 const selector='main h1,main section h2,main section h3:not(#profile-name),main .work-card,main .shelf-slot,main #news-list > *,main #legal-informatics-list > *,main #profile-themes > *';
 const scan=()=>{document.querySelectorAll(selector).forEach((el,i)=>{if(seen.has(el)||el.closest('[hidden]'))return;seen.add(el);el.style.setProperty('--dls-delay',((i%3)*55)+'ms');io.observe(el)})};
 const main=document.querySelector('main');if(!main)return;const hero=main.querySelector('section:first-child');if(hero&&hero.querySelector('#slide-image')){hero.classList.add('dls-enter');seen.add(hero.querySelector('#slide-title'))}
 scan();let pending=false;new MutationObserver(()=>{if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;scan()})}).observe(main,{childList:true,subtree:true});
})();
