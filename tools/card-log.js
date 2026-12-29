// Ticks a skill on today's column of the online diary card. Same browser storage as index.html; nothing is uploaded.
// Skill ids come from SKILLS in index.html: module key + position (for example dt-2 is TIPP).
window.logSkillToday=function(sid){
 var KEY='lo-dbt-diary-card-v1',raw,S;
 try{raw=localStorage.getItem(KEY);}catch(e){return 'blocked';}
 try{S=raw?JSON.parse(raw):{v:1,days:{},weeks:{}};}catch(e){return 'blocked';} // never overwrite data we can't read
 if(!S||typeof S!=='object') return 'blocked';
 var p=function(n){return (n<10?'0':'')+n;},d=new Date(),k=d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate());
 S.days=S.days||{};
 var day=S.days[k]||(S.days[k]={r:{},s:{},u:null,n:''}); day.s=day.s||{};
 if(day.s[sid]) return 'already';
 day.s[sid]=1;
 try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){return 'blocked';}
 return 'added';
};
window.wireSkillButton=function(btn,msg,sid,name){
 btn.addEventListener('click',function(){
  var r=window.logSkillToday(sid);
  if(r==='blocked'){msg.textContent='This browser is blocking saved data, so it couldn’t be added. You can tick '+name+' on a printed card instead.';return;}
  btn.disabled=true; btn.textContent='On today’s card ✓';
  msg.innerHTML=(r==='already'?'It was already ticked today. ':'Saved in this browser only. ')+'<a href="/">Open your card</a>';
 });
};
