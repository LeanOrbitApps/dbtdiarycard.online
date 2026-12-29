// DEAR MAN script builder. Everything stays in the page: nothing is saved or sent unless the visitor copies it,
// prints it, or ticks the skill on today's card (tools/card-log.js). Hints are prompts, not rules.
(function(){
'use strict';
var $=function(id){return document.getElementById(id);},root=$('builder-box'),F=['d','e','a','r','n'],mode='ask',undo=null,logWired=false;
var LABEL={
 ask:{a:'Assert: what exactly am I asking for?',r:"Reinforce: what's in it for them, or for both of us?",n:'Negotiate: what could I offer if they say no?'},
 no:{a:'Assert: how will I say no, plainly?',r:'Reinforce: what does my no make possible?',n:'Negotiate: is there something else I can offer? (optional)'}
};
var HOLD={
 ask:["You've canceled our last three dinners on the day.","I feel hurt, and I miss you.","I'd like us to pick one night a week and keep it.","Then we'd both get something to look forward to.","If a whole evening is hard, could we do breakfast on Sundays?"],
 no:["You've asked me to host the holiday again this year.","I feel worn out just thinking about it.","I'm not going to host this time.","That way I can come and enjoy it with everyone.","I can bring dessert and help clean up."]
};
var EX=[
 ['ask','Time off work',["I've worked the last four weekends.","I'm exhausted, and I haven't seen my family.","I'd like next weekend off.","I'll be sharper on Monday, and I can cover the holiday shift.","If the whole weekend won't work, could I have Sunday?"]],
 ['ask','Roommate and dishes',["The sink has been full since Tuesday, and I've washed up twice this week.","I feel frustrated when I can't cook after work.","I'd like us each to wash our own dishes the same day.","The kitchen would be easier for both of us to use.","If the same day is too much, how about by the next morning?"]],
 ['ask','More replies to texts',["I texted on Friday and Saturday and heard back on Monday.","I feel anxious when I don't know if you're OK.","I'd like a quick reply the same day, even one word.","Then I won't send five more messages.","If you're busy, would a thumbs up work?"]],
 ['no','Lending money',["You've asked to borrow $200 until payday.","I feel uncomfortable lending money to friends.","I'm not able to lend it.","I'd like to keep money out of our friendship.","I can help you look at other options this weekend."]],
 ['no','Extra work',["You've asked me to take on the Miller project this week.","I'm worried about the two deadlines I already have.","I can't take it on this week.","That way the current work gets done properly.","I could start it next Monday."]],
 ['no','A family visit',["You've asked to stay with us for two weeks in July.","I feel overwhelmed by a visit that long.","Two weeks doesn't work for us.","A shorter visit means I can really enjoy having you here.","Could you come for a long weekend?"]]
];
var val=function(k){return $('dm-'+k).value.trim().replace(/\s+/g,' ');};
var sent=function(t){if(!t) return ''; t=t.charAt(0).toUpperCase()+t.slice(1); return /[.!?…]["'”’)]?$/.test(t)?t:t+'.';};
var words=function(t){return t?t.split(' ').length:0;};
function hint(k){
 var t=val(k),h=[];
 if(k==='d'){
  if(/\b(always|never|every time|constantly)\b/i.test(t)) h.push('"Always" and "never" are easy to argue with. Try a number or a date.');
  if(/\b(rude|selfish|lazy|inconsiderate|ridiculous|unfair|disrespectful|careless|crazy|mean)\b/i.test(t)) h.push('That sounds like a judgment. What would a camera have recorded?');
 }
 if(k==='e'){
  if(/\byou make me\b|\byou made me\b/i.test(t)) h.push('Try "I feel..." in place of "you make me feel...".');
  else if(/\bI feel (like|that) (you|he|she|they)\b/i.test(t)) h.push('That may be a thought about them. Name your feeling, such as hurt, worried or tired.');
 }
 if(k==='a'){
  if(/\b(sorry|just|maybe|kind of|sort of|if (it's|that's|it’s|that’s) (ok|okay|alright|all right)|i guess|hopefully)\b/i.test(t)) h.push('You can cut the softening words. Say it plainly.');
  if(mode==='ask'&&/\b(better|more considerate|more respectful|nicer|more supportive)\b/i.test(t)) h.push("Could they tell when they've done it? Ask for something specific.");
 }
 if(k==='r'&&/\b(or else|or i('ll| will|’ll)|you'll regret|you’ll regret)\b/i.test(t)) h.push('This may land as a threat. Try starting with what gets better.');
 if(words(t)>35) h.push('This is getting long. One or two sentences is enough.');
 $('dm-h-'+k).textContent=h.join(' ');
}
function lines(){return ['d','e','a','r'].map(function(k){return sent(val(k));});}
function speech(){return lines().filter(Boolean).join(' ');}
function pushback(){var a=sent(val('a')); return a?'I hear you. '+a:'';}
function render(){
 F.forEach(hint);
 var any=F.some(val),a=val('a'); $('dm-out').hidden=!any; $('dm-tools').hidden=!any; if(!any) return;
 $('dm-say').textContent=speech()||'Fill in the first four boxes and your script appears here.';
 $('dm-miss').textContent=a?'':(mode==='ask'?"There's no request yet. Fill in Assert so they know what you want.":"There's no clear no yet. Fill in Assert so they aren't left guessing.");
 $('dm-back').hidden=!a; $('dm-again').textContent=pushback();
 $('dm-neg').hidden=!val('n'); $('dm-offer').textContent=sent(val('n')); $('dm-negh').textContent=mode==='ask'?'Negotiate: if the answer is still no':'Negotiate: what you can offer instead';
}
function setMode(m){mode=m; root.querySelectorAll('[data-mode]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.mode===m));});
 ['a','r','n'].forEach(function(k){$('dm-l-'+k).textContent=LABEL[m][k];}); F.forEach(function(k,i){$('dm-'+k).placeholder=HOLD[m][i];});
 $('dm-ex').innerHTML=''; EX.forEach(function(x){if(x[0]!==m) return; var b=document.createElement('button'); b.type='button'; b.className='tl-btn'; b.textContent=x[1]; b.addEventListener('click',function(){fill(x[2],'Example loaded. Change the words to fit you.');}); $('dm-ex').appendChild(b);});
 render();}
function fill(v,msg){
 var old=F.map(function(k){return $('dm-'+k).value;}); undo=old.some(function(t){return t.trim();})?old:null;
 F.forEach(function(k,i){$('dm-'+k).value=v[i]||'';}); $('dm-note').textContent=msg+' '; say('');
 if(undo){var u=document.createElement('button'); u.type='button'; u.className='dm-undo'; u.textContent='Undo'; u.addEventListener('click',function(){var o=undo; undo=null; F.forEach(function(k,i){$('dm-'+k).value=o[i];}); $('dm-note').textContent='Your words are back.'; render();}); $('dm-note').appendChild(u);}
 render();
}
function say(t){$('dm-msg').textContent=t;}
function copy(t,ok){
 var no=function(){say('This browser blocked copying. You can select the script and copy it by hand.');};
 if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function(){say(ok);},no); else no();
}
function plan(){
 var n=['Describe','Express','Assert','Reinforce'],o=['My DEAR MAN script','']; lines().forEach(function(t,i){if(t) o.push(n[i]+': '+t);});
 if(pushback()) o.push('Stay mindful, if they change the subject: '+pushback());
 o.push('Appear confident: Steady voice, sit or stand upright, no apology for asking.'.replace('asking',mode==='no'?'saying no':'asking'));
 if(val('n')) o.push('Negotiate: '+sent(val('n'))); return o.join('\n');
}
root.addEventListener('input',function(){$('dm-note').textContent=''; say(''); render();});
root.querySelectorAll('[data-mode]').forEach(function(b){b.addEventListener('click',function(){setMode(b.dataset.mode);});});
$('dm-copy').addEventListener('click',function(){if(!speech()){say('There are no words to copy yet.');return;} copy(speech(),'Copied as one message. Read it once more before you send it.');});
$('dm-copyall').addEventListener('click',function(){copy(plan(),'Copied the whole plan, one step per line.');});
$('dm-clear').addEventListener('click',function(){fill([],'Cleared.');});
$('dm-print').addEventListener('click',function(){
 var p=$('dm-paper'); p.innerHTML='<h2>My DEAR MAN script</h2>';
 plan().split('\n').slice(2).forEach(function(l){var i=l.indexOf(': '),d=document.createElement('p'),s=document.createElement('strong'); s.textContent=l.slice(0,i); d.appendChild(s); d.appendChild(document.createTextNode(l.slice(i+2))); p.appendChild(d);});
 var f=document.createElement('p'); f.className='dm-foot'; f.textContent='Free DBT tools · dbtdiarycard.online'; p.appendChild(f);
 document.body.classList.add('dm-printing'); window.print();
});
window.addEventListener('afterprint',function(){document.body.classList.remove('dm-printing');});
window.wireSkillButton($('dm-log'),$('dm-msg'),'ie-0','DEAR MAN');
root.hidden=false; setMode('ask');
})();
