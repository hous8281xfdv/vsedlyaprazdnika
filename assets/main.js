(function(){var d=document,b=d.body,$=function(i){return d.getElementById(i)};
var bg=d.querySelector('.burger');
bg.addEventListener('click',function(){var o=d.documentElement.classList.toggle('mo');bg.setAttribute('aria-expanded',o)});
d.querySelectorAll('.mm a').forEach(function(a){a.addEventListener('click',function(){d.documentElement.classList.remove('mo')})});
window.addEventListener('resize',function(){if(innerWidth>=900)d.documentElement.classList.remove('mo')});
var it=d.querySelectorAll('.rev');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});it.forEach(function(e){io.observe(e)})}else{it.forEach(function(e){e.classList.add('in')})}
d.querySelectorAll('.route').forEach(function(a){a.href='https://yandex.ru/maps/?text='+encodeURIComponent(a.dataset.q);a.target='_blank';a.rel='noopener'});
var y=d.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear();
function upd(){if(!$('f1'))return;var t='Здравствуйте! Хочу заказать: '+$('f1').value+'. '+$('f5').value+'.';
if($('f2').value.trim())t+=' Меня зовут '+$('f2').value.trim()+'.';
if($('f3').value){var p=$('f3').value.split('-');t+=' Дата: '+p[2]+'.'+p[1]+'.'+p[0]+'.'}
if($('f4').value.trim())t+=' Комментарий: '+$('f4').value.trim();
$('go').href='https://wa.me/79687928888?text='+encodeURIComponent(t)}
if($('f1'))['f1','f2','f3','f4','f5'].forEach(function(i){$(i).addEventListener('input',upd);$(i).addEventListener('change',upd)});
d.querySelectorAll('.card[data-c]').forEach(function(a){a.addEventListener('click',function(){$('f1').value=a.dataset.c;upd()})});
if($('go'))upd()})();
