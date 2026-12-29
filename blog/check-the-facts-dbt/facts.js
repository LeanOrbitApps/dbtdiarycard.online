// Check the facts fill-in. Answers stay in the page: nothing is saved or sent unless the visitor copies them
// or ticks the skill on today's card (tools/card-log.js). The "fits when" text matches the chart in
// blog/opposite-action-dbt/ and page 2 of the worksheet; change them together.
(function(){
'use strict';
var E=[["fear", "Fear or anxiety", "Your life, health or wellbeing is in danger, or someone else’s is"], ["anger", "Anger", "An important goal is blocked, or you or someone you care about is attacked, insulted or threatened"], ["sadness", "Sadness", "You’ve lost someone or something, or life isn’t what you hoped for"], ["shame", "Shame", "People you care about would reject you if they knew"], ["guilt", "Guilt", "What you did goes against your own values"], ["jealousy", "Jealousy", "Someone may really take a relationship or thing that matters to you"], ["envy", "Envy", "Someone has something you want or need and don’t have"], ["disgust", "Disgust", "Something could make you ill, or someone’s behavior could really harm you"]];
var A=[['no','No, it doesn’t fit'],['part','It fits, but it’s too strong'],['yes','Yes, it fits'],['unsure','I can’t tell yet']];
var T={
 no:['Try opposite action','The feeling is real, but it’s pointing the wrong way this time. Notice what it’s pushing you to do, then do the reverse, all the way.','/blog/opposite-action-dbt/','See the opposite action'],
 part:['Turn it down, then deal with what’s real','Slow your breathing for two minutes. Then pick the one part that is true, and decide what to do about that part only.','/tools/paced-breathing/','Start the breathing timer'],
 yes:['Work on the problem','Your feeling makes sense. Name the problem in one sentence and pick one thing you can do about it. If you can’t change it, practice accepting that it happened, which isn’t the same as approving.','/blog/dear-man-dbt/#builder','Need to ask for something? DEAR MAN'],
 unsure:['Find out one thing first','Which single fact would settle it? Ask, or wait for it. Until then, hold off on anything you can’t take back.','/blog/wise-mind-dbt/','Ask wise mind']
};
var root=document.getElementById('facts'),$=function(id){return document.getElementById(id);},emo=null,lvl=null,ans=null,h='';
E.forEach(function(e,i){h+='<button type="button" class="tl-btn" data-e="'+i+'" aria-pressed="false">'+e[1]+'</button>';}); $('cf-emo').innerHTML=h; h='';
for(var i=0;i<6;i++) h+='<button type="button" class="tl-btn" data-l="'+i+'" aria-pressed="false" aria-label="'+i+' out of 5">'+i+'</button>'; $('cf-lvl').innerHTML=h; h='';
A.forEach(function(a){h+='<button type="button" class="tl-btn" data-a="'+a[0]+'" aria-pressed="false">'+a[1]+'</button>';}); $('cf-ans').innerHTML=h;
root.hidden=false;
function press(sel,b){root.querySelectorAll(sel).forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});}
function summary(){
 var v=function(id){return $(id).value.trim()||'-';};
 return ['Check the facts','Feeling: '+(emo===null?'-':E[emo][1])+(lvl===null?'':', '+lvl+' out of 5'),'What happened: '+v('cf-a'),'What I told myself: '+v('cf-b'),'Other explanations: '+v('cf-c'),'What I’m afraid of, and how likely: '+v('cf-d'),'How I would cope: '+v('cf-e'),'Does it fit? '+A.filter(function(a){return a[0]===ans;})[0][1],'Next: '+T[ans][0]].join('\n');
}
function result(){
 var t=T[ans],out=$('cf-out'),href=t[2]+(ans==='no'?(emo===null?'#chart':'#'+E[emo][0]):'');
 var danger=(ans==='yes'||ans==='part')&&emo!==null&&(E[emo][0]==='fear'||E[emo][0]==='anger');
 out.innerHTML=(danger?'<div class="tl-crisis"><p>If someone is hurting or threatening you, trust the feeling. Get somewhere safe and contact someone who can help. In an emergency in the US, call 911.</p></div>':'')
 +'<div class="tl-res"><h3>'+t[0]+'</h3><p>'+t[1]+'</p><div class="tl-row"><a class="tl-main" href="'+href+'" target="_blank" rel="noopener">'+t[3]+'</a><button type="button" class="tl-main alt" id="cf-log">Add to today’s card</button><button type="button" class="tl-main alt" id="cf-copy">Copy my answers</button></div><p class="tl-msg" id="cf-msg" role="status"></p></div>';
 window.wireSkillButton($('cf-log'),$('cf-msg'),'er-0','check the facts');
 $('cf-copy').addEventListener('click',function(){
  var ok=function(){$('cf-msg').textContent='Copied. Paste it into your notes or a message to your therapist.';},no=function(){$('cf-msg').textContent='This browser blocked copying. You can select and copy your answers above.';};
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(summary()).then(ok,no); else no();
 });
}
root.addEventListener('click',function(ev){
 var b=ev.target.closest('.tl-btn'); if(!b) return;
 if(b.dataset.e!==undefined){emo=+b.dataset.e; press('[data-e]',b); $('cf-fit').innerHTML='<strong>'+E[emo][1]+'</strong> usually fits when: '+E[emo][2].charAt(0).toLowerCase()+E[emo][2].slice(1)+'.';}
 else if(b.dataset.l!==undefined){lvl=+b.dataset.l; press('[data-l]',b); $('cf-high').innerHTML=lvl>=4?'<p class="tl-msg">That’s a lot to think through right now. Try <a href="/tools/paced-breathing/" target="_blank" rel="noopener">two minutes of slow breathing</a> first, then come back.</p>':'';}
 else {ans=b.dataset.a; press('[data-a]',b);}
 if(ans) result();
});
})();
