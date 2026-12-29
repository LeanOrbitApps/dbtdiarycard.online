// Skill finder. Levels 0-3 use the matches on the DBT cheat sheet ("Which DBT skill do I need right now?").
// Levels 4-5 use body-first or buy-time skills. Keep both in step with the cheat sheet and the table on this page.
(function(){
'use strict';
var K={
 tipp:['TIPP','dt-2','Put cold water on your face for up to 30 seconds, or breathe in for 5 and out for 7 for two minutes.','/blog/tipp-skill-dbt/','How to do TIPP','Skip the cold water and hard exercise unless a doctor says they’re OK for you if you have a heart or other medical condition, take beta blockers, have or had an eating disorder, or are allergic to cold. The breathing is usually fine.'],
 breathe:['Paced breathing (from TIPP)','dt-2','Breathe in for 5 and out for 7. Two minutes is enough to start.','/tools/paced-breathing/','Start the timer'],
 stop:['STOP','dt-0','Don’t move yet. Step back, notice what’s going on, then choose what to do.','/blog/dbt-cheat-sheet/','See STOP spelled out'],
 pros:['Pros and cons','dt-1','List what acting on the urge gives you and costs you, tonight and tomorrow.'],
 soothe:['Self-soothe','dt-4','Pick one sense. A warm drink, a soft blanket, a song you love.'],
 accepts:['Distract (Wise Mind ACCEPTS)','dt-3','Do something that takes your full attention for 20 minutes. A game, a call, a puzzle.','/blog/dbt-cheat-sheet/','See what ACCEPTS stands for'],
 improve:['IMPROVE the moment','dt-5','Make this moment a little easier. Picture a safe place, or do just one thing.','/blog/dbt-cheat-sheet/','See what IMPROVE stands for'],
 facts:['Check the facts','er-0','Say what happened as a camera would record it. Does the feeling fit that?','/blog/check-the-facts-dbt/#tool','Check the facts now'],
 opp:['Opposite action','er-1','Notice what the feeling wants you to do. If that won’t help, do the opposite, all the way.','/blog/opposite-action-dbt/#chart','See the opposite for each feeling'],
 cope:['Cope ahead','er-5','Picture the hard moment and rehearse how you’ll handle it.'],
 mastery:['Build mastery','er-4','Do one small thing that’s slightly hard, like washing three dishes.'],
 nonj:['Nonjudgmental stance','mf-4','Say what happened without the insults. “I forgot,” not “I’m useless.”'],
 dear:['DEAR MAN','ie-0','Say the facts, how you feel, and exactly what you’re asking for.','/blog/dear-man-dbt/','See the steps and a script'],
 fast:['FAST','ie-2','Be fair, don’t over-apologize, stick to your values, and be truthful.'],
 radical:['Radical acceptance','dt-6','Say, “This is what happened.” Accepting it isn’t approving of it.'],
 willing:['Willingness','dt-8','Ask, “What does this moment need from me?” Then do that one thing.'],
 one:['One-mindfully','mf-5','Do one thing with all your attention. Feel the pillow, or count your breaths.']
};
var F=[['Panicky or flooded',['tipp','soothe'],['tipp','soothe']],['Fighting an urge',['stop','pros'],['stop','tipp']],['Angry',['facts','opp'],['stop','tipp']],['Anxious or worried',['facts','cope'],['breathe','soothe']],['Sad or flat',['opp','mastery'],['soothe','accepts']],['Ashamed',['facts','nonj'],['soothe','accepts']],['Need to ask or say no',['dear','fast'],['stop','breathe']],['Stuck with something I can’t change',['radical','willing'],['improve','breathe']],['Awake at 2 AM',['soothe','one'],['breathe','soothe']]];
var root=document.getElementById('finder'),feel=null,level=null,$=function(id){return document.getElementById(id);};
var h='';F.forEach(function(f,i){h+='<button type="button" class="tl-btn" data-f="'+i+'" aria-pressed="false">'+f[0]+'</button>';});
h+='<button type="button" class="tl-btn" data-f="crisis" aria-pressed="false">I want to hurt myself</button>';
$('fd-feel').innerHTML=h; h='';for(var i=0;i<6;i++) h+='<button type="button" class="tl-btn" data-l="'+i+'" aria-pressed="false" aria-label="'+i+' out of 5">'+i+'</button>'; $('fd-level').innerHTML=h;
root.hidden=false;
function press(sel,b){root.querySelectorAll(sel).forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});}
function show(){
 var out=$('fd-out'),crisis=feel==='crisis'; $('fd-q2').hidden=feel===null||crisis; out.innerHTML='';
 if(crisis){out.innerHTML='<div class="tl-crisis"><p><strong>Please reach a person first. A skill can wait.</strong></p><p>In the US, call or text <a href="tel:988"><strong>988</strong></a> any time. Elsewhere, find a line at <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a> or call your local emergency number.</p><p>If you have a safety plan, use it now. If you can, move away from anything you could use to hurt yourself, and tell someone near you.</p></div>'; out.focus(); return;}
 if(feel===null||level===null) return;
 var f=F[feel],high=level>=4,ids=f[high?2:1];
 var note=high?'That’s a lot. Don’t try to solve anything yet. Calm your body or buy some time first.'+(f[0]==='Need to ask or say no'?' The conversation can wait until you’re at 3 or lower.':''):level<=1?'This is a good level to practice at, so the skill is easier to reach on a harder day.':'You can still think at this level, so work on the feeling or the problem.';
 out.innerHTML=(high?'<div class="tl-crisis"><p>If you might act on an urge to hurt yourself, reach a person first. In the US, call or text <a href="tel:988"><strong>988</strong></a>.</p></div>':'')+'<p class="tl-note">'+note+'</p>';
 ids.forEach(function(id,n){var s=K[id],d=document.createElement('div'); d.className='tl-res';
  d.innerHTML='<h3>'+(n?'Or try: ':'Try: ')+s[0]+'</h3><p>'+s[2]+'</p>'+(s[5]?'<p class="caution">'+s[5]+'</p>':'')+'<div class="tl-row">'+(s[3]?'<a class="tl-main" href="'+s[3]+'">'+s[4]+'</a>':'')+'<button type="button" class="tl-main alt">I used it: add to today’s card</button></div><p class="tl-msg" role="status"></p>';
  window.wireSkillButton(d.querySelector('button'),d.querySelector('.tl-msg'),s[1],s[0]); out.appendChild(d);});
 out.focus({preventScroll:true}); if(out.getBoundingClientRect().top>innerHeight*.7) out.scrollIntoView({block:'center'});
}
root.addEventListener('click',function(e){var b=e.target.closest('.tl-btn'); if(!b) return; if(b.dataset.f!==undefined){feel=b.dataset.f==='crisis'?'crisis':+b.dataset.f; level=null; press('[data-l]',null); press('[data-f]',b);} else {level=+b.dataset.l; press('[data-l]',b);} show();});
window.FINDER={K:K,F:F};
})();
