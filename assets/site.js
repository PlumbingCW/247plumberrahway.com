(function(){
var d=document,h=d.documentElement;
var b=d.querySelector('.hamb'),dr=d.querySelector('.mob-drawer'),ov=d.querySelector('.mob-overlay'),cl=d.querySelector('.mob-drawer .close');
function open(){dr.classList.add('open');ov.classList.add('open');h.style.overflow='hidden';b.setAttribute('aria-expanded','true');dr.setAttribute('aria-hidden','false')}
function close(){dr.classList.remove('open');ov.classList.remove('open');h.style.overflow='';b.setAttribute('aria-expanded','false');dr.setAttribute('aria-hidden','true')}
if(b&&dr&&ov){b.addEventListener('click',open);ov.addEventListener('click',close);if(cl)cl.addEventListener('click',close);
d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
dr.addEventListener('click',function(e){if(e.target.closest('a'))close()});
window.addEventListener('resize',function(){if(window.innerWidth>768)close()});}
})();
