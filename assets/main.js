document.documentElement.classList.add('js');
var menu=document.querySelector('.menu'),burger=document.querySelector('.burger'),drop=document.querySelector('.drop');
burger.onclick=function(){burger.setAttribute('aria-expanded',menu.classList.toggle('open'))};
drop.querySelector('button').onclick=function(){this.setAttribute('aria-expanded',drop.classList.toggle('open'))};
function count(el){var end=+el.dataset.count,suf=el.dataset.suffix||'',t0=null;function step(t){t0=t0||t;var k=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*k).toLocaleString('en-US')+suf;if(k<1)requestAnimationFrame(step)}requestAnimationFrame(step)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');if(e.target.dataset.count)count(e.target);io.unobserve(e.target)})},{threshold:.15});
document.querySelectorAll('.rv,[data-count]').forEach(function(el){io.observe(el)});
document.querySelectorAll('.cform').forEach(function(f){f.addEventListener('submit',function(ev){ev.preventDefault();var d=new FormData(f),text='Name: '+d.get('n')+'\nEmail: '+d.get('e')+'\nPhone: '+d.get('p')+'\nWebsite: '+d.get('u')+'\nService: '+d.get('s')+'\nMessage: '+d.get('m');if(ev.submitter&&ev.submitter.value==='mail'){location.href='mailto:dibasamima00@gmail.com?subject='+encodeURIComponent('Website enquiry: '+d.get('s'))+'&body='+encodeURIComponent(text)}else{location.href='https://wa.me/8801776488534?text='+encodeURIComponent(text)}})});
