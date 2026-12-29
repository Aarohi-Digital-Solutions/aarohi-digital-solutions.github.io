(function(){
var d=document,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
d.documentElement.classList.add('js');
// Draw the word "Aadesh" once its font is here
var word=d.querySelector('.aadesh'),go=function(){word.classList.add('go')};setTimeout(go,1200);
if(d.fonts&&d.fonts.load)d.fonts.load('700 200px Rasa','આદેશ').then(go,go);else go();
// Sections rise in as they are reached
var r=d.querySelectorAll('.rise');
if(still||!('IntersectionObserver' in window))r.forEach(function(e){e.classList.add('in-view')});
else{var o=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in-view');o.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});r.forEach(function(e){o.observe(e)})}
// Navnath wheel: the chosen Nath turns to the top
var ring=d.querySelector('.ring'),b=[].slice.call(ring.querySelectorAll('button')),big=ring.querySelectorAll('.hub img'),t=d.querySelectorAll('.tell article'),now=0,turn=0,timer;
function pick(i){var s=i-now;if(s>4)s-=9;if(s<-4)s+=9;turn-=s*40;now=i;ring.style.setProperty('--turn',turn+'deg');
b.forEach(function(e,k){e.setAttribute('aria-pressed',k===i)});[big,t].forEach(function(g){g.forEach(function(e,k){e.classList.toggle('on',k===i)})})}
b.forEach(function(e,i){e.addEventListener('click',function(){clearInterval(timer);timer=0;pick(i)})});
if(!still&&'IntersectionObserver' in window){var used=false;ring.addEventListener('pointerdown',function(){used=true});ring.addEventListener('focusin',function(){used=true;clearInterval(timer)});d.querySelector('.tell').addEventListener('pointerenter',function(){used=true;clearInterval(timer)});
new IntersectionObserver(function(l){clearInterval(timer);if(l[0].isIntersecting&&!used)timer=setInterval(function(){used?clearInterval(timer):pick((now+1)%9)},6000)},{threshold:.4}).observe(ring)}
// Screenshot arrows, and the phone menu closes after a tap
var row=d.querySelector('.shots');d.querySelectorAll('.arrows button').forEach(function(e,i){e.addEventListener('click',function(){row.scrollBy({left:(i?1:-1)*Math.max(260,row.clientWidth*.6),behavior:still?'auto':'smooth'})})});
var menu=d.querySelector('.menu'),wide=matchMedia('(min-width:821px)');function fit(){menu.open=wide.matches}fit();wide.addEventListener('change',fit);
menu.addEventListener('click',function(e){if(e.target.tagName==='A'&&!wide.matches)menu.open=false});
// The splash opens as in the app: logo first, then the turning yantra
var sp=d.querySelector('.splash');if('IntersectionObserver' in window)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){sp.classList.add('go');o.disconnect()}},{threshold:.35}).observe(sp);
// Sparks of the dhuni (sacred fire) rising behind the word
var c=d.getElementById('sparks');if(still)return;var g=c.getContext('2d'),w,h,p=[],run=false;
function size(){var q=Math.min(devicePixelRatio||1,2);w=c.clientWidth;h=c.clientHeight;c.width=w*q;c.height=h*q;g.setTransform(q,0,0,q,0,0)}
function born(a){return{x:w*(.2+.6*Math.random()),y:a?h*Math.random():h+10,v:.35+Math.random()*.9,s:.8+Math.random()*2,k:Math.random()*6.3}}
function draw(){if(!run)return;g.clearRect(0,0,w,h);p.forEach(function(s,i){s.y-=s.v;s.k+=.02;s.x+=Math.sin(s.k)*.45;if(s.y<h*.05)p[i]=born();g.globalAlpha=Math.max(0,Math.min(1,s.y/h))*(.55+.35*Math.sin(s.k*3));g.fillStyle='#ffd08a';g.beginPath();g.arc(s.x,s.y,s.s,0,6.3);g.fill()});requestAnimationFrame(draw)}
size();addEventListener('resize',size);for(var i=0;i<(w<700?36:70);i++)p.push(born(true));
if('IntersectionObserver' in window)new IntersectionObserver(function(l){var v=l[0].isIntersecting;if(v&&!run){run=true;draw()}else if(!v)run=false}).observe(c);else{run=true;draw()}
})();
