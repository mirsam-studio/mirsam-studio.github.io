(function(){
var d=document,h=d.documentElement,top=d.getElementById('top'),bar=d.querySelector('.prog i');
var still=function(){return h.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches};
// reveal on scroll (IntersectionObserver, no per-scroll work)
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
d.querySelectorAll('.rv').forEach(function(el){io?io.observe(el):el.classList.add('in')});
// header state + progress + active nav (one rAF-throttled passive listener)
var secs=[].slice.call(d.querySelectorAll('main section[id]')),links=[].slice.call(d.querySelectorAll('nav a')),tick=false;
function upd(){tick=false;var y=scrollY,m=h.scrollHeight-innerHeight;
 top.classList.toggle('solid',y>40);bar.parentNode.style.setProperty('--p',m>0?y/m:0);bar.style.setProperty('--p',m>0?y/m:0);
 var cur='';secs.forEach(function(s){if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
 links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});upd();
// motion toggle (persisted)
var mt=d.getElementById('mt');
function paint(){var off=h.classList.contains('still');mt.setAttribute('aria-pressed',off);mt.textContent=off?mt.dataset.on:mt.dataset.off}
mt.addEventListener('click',function(){h.classList.toggle('still');try{localStorage.setItem('mirsam-motion',h.classList.contains('still')?'off':'on')}catch(e){}paint()});paint();
// mobile menu
var bg=d.getElementById('bg');
function menu(o){d.body.classList.toggle('menu',o);bg.setAttribute('aria-expanded',o)}
bg.addEventListener('click',function(){menu(!d.body.classList.contains('menu'))});
links.forEach(function(a){a.addEventListener('click',function(){menu(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
// work rail buttons
var rail=d.getElementById('rail');
function step(dir){var w=rail.querySelector('.pc').offsetWidth+26;rail.scrollBy({left:dir*w*(h.dir==='rtl'?-1:1),behavior:still()?'auto':'smooth'})}
d.getElementById('rn').addEventListener('click',function(){step(1)});d.getElementById('rp').addEventListener('click',function(){step(-1)});
})();
