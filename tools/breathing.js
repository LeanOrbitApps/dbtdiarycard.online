// Paced breathing timer. Fills every <div data-breathing></div>. Needs tools.css and card-log.js.
(function(){
'use strict';
function make(root){
 root.classList.add('br');
 root.innerHTML='<div class="br-set"><fieldset><legend>Pace</legend><div class="tl-opts" data-g="pace"><button type="button" class="tl-btn" data-v="5,7" aria-pressed="true">In 5, out 7</button><button type="button" class="tl-btn" data-v="4,6" aria-pressed="false">In 4, out 6</button></div></fieldset><fieldset><legend>Time</legend><div class="tl-opts" data-g="mins"><button type="button" class="tl-btn" data-v="1" aria-pressed="false">1 min</button><button type="button" class="tl-btn" data-v="2" aria-pressed="true">2 min</button><button type="button" class="tl-btn" data-v="5" aria-pressed="false">5 min</button></div></fieldset></div>'
 +'<div class="br-stage"><span class="br-ring" aria-hidden="true"></span><span class="br-ball" aria-hidden="true"></span><div class="br-text"><p class="br-phase">Ready</p><p class="br-count" aria-hidden="true"></p></div></div>'
 +'<p class="br-left"></p><p class="sr-only" role="status" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)"></p>'
 +'<div class="tl-row"><button type="button" class="tl-main" data-a="go">Start</button><button type="button" class="tl-main alt" data-a="stop" hidden>Stop</button><label class="br-snd"><input type="checkbox"> Soft tone</label></div>'
 +'<div class="br-done" hidden><p class="tl-note"><strong>Done.</strong> Notice how your body feels now. If you’re still at a 4 or 5, go again or try another skill.</p><div class="tl-row"><button type="button" class="tl-main alt" data-a="log">Add TIPP to today’s card</button></div><p class="tl-msg" role="status"></p></div>';
 var q=function(s){return root.querySelector(s);},ball=q('.br-ball'),phaseEl=q('.br-phase'),count=q('.br-count'),left=q('.br-left'),live=q('[role=status]'),go=q('[data-a=go]'),stop=q('[data-a=stop]'),done=q('.br-done'),snd=q('input');
 var pace=[5,7],mins=2,running=false,t0=0,raf=0,last='',ctx=null,lock=null;
 window.wireSkillButton(q('[data-a=log]'),q('.tl-msg'),'dt-2','TIPP');
 root.addEventListener('click',function(e){var b=e.target.closest('.tl-btn'); if(!b||running) return; var g=b.parentNode; g.querySelectorAll('.tl-btn').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));}); if(g.dataset.g==='pace') pace=b.dataset.v.split(',').map(Number); else mins=+b.dataset.v;});
 function tone(f,len){if(!snd.checked||!ctx) return; var o=ctx.createOscillator(),g=ctx.createGain(),n=ctx.currentTime; o.frequency.value=f; g.gain.setValueAtTime(0,n); g.gain.linearRampToValueAtTime(.12,n+.15); g.gain.exponentialRampToValueAtTime(.001,n+len); o.connect(g); g.connect(ctx.destination); o.start(n); o.stop(n+len);}
 function audio(){if(!snd.checked) return; try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)(); ctx.resume();}catch(e){}}
 snd.addEventListener('change',audio);
 function wake(){if(navigator.wakeLock) navigator.wakeLock.request('screen').then(function(l){if(running) lock=l; else l.release();},function(){});}
 document.addEventListener('visibilitychange',function(){if(running&&!document.hidden) wake();});
 function end(finished){running=false; cancelAnimationFrame(raf); if(lock){lock.release();lock=null;} root.querySelectorAll('.tl-btn').forEach(function(b){b.disabled=false;}); go.hidden=false; go.textContent=finished?'Go again':'Start'; stop.hidden=true; ball.style.transform=''; count.textContent=''; left.textContent=''; phaseEl.textContent=finished?'Well done':'Ready'; live.textContent=finished?'Finished.':'Stopped.'; done.hidden=!finished;}
 function tick(){if(!running) return; var t=(performance.now()-t0)/1000,total=mins*60;
  if(t<0){phaseEl.textContent='Get ready';count.textContent=Math.ceil(-t);raf=requestAnimationFrame(tick);return;}
  if(t>=total){tone(392,1.2);end(true);return;}
  var c=t%(pace[0]+pace[1]),inn=c<pace[0],p=inn?c/pace[0]:(c-pace[0])/pace[1],e=(1-Math.cos(Math.PI*p))/2,name=inn?'Breathe in':'Breathe out';
  ball.style.transform='scale('+(inn?.45+.55*e:1-.55*e).toFixed(4)+')';
  if(name!==last){last=name;phaseEl.textContent=name;live.textContent=name;tone(inn?330:262,1.4);}
  count.textContent=Math.ceil(inn?pace[0]-c:pace[0]+pace[1]-c);
  var r=Math.ceil(total-t); left.textContent=Math.floor(r/60)+':'+(r%60<10?'0':'')+r%60+' left';
  raf=requestAnimationFrame(tick);}
 go.addEventListener('click',function(){audio(); running=true; last=''; done.hidden=true; t0=performance.now()+3000; go.hidden=true; stop.hidden=false; stop.focus({preventScroll:true}); root.querySelectorAll('.tl-btn').forEach(function(b){b.disabled=true;}); wake(); tick();});
 stop.addEventListener('click',function(){end(false); go.focus({preventScroll:true});});
}
document.querySelectorAll('[data-breathing]').forEach(make);
})();
