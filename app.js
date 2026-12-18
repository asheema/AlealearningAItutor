document.addEventListener("DOMContentLoaded", () => {
 const form=document.getElementById("tutorForm"); if(!form)return;
 const input=document.getElementById("tutorInput"), box=document.getElementById("chatMessages"), send=form.querySelector("button");
 function bubble(text,role,sources=[],error=false){
  const el=document.createElement("div"); el.className="bubble "+role+(error?" error":"");
  const body=document.createElement("div"); body.textContent=text; el.appendChild(body);
  if(sources.length){const s=document.createElement("div");s.className="source-tags";s.textContent="Sources: "+sources.join(" · ");el.appendChild(s);}
  box.appendChild(el);box.scrollTop=box.scrollHeight;return el;
 }
 async function loadRecommendations(){
  const list=document.getElementById("recommendations"), mastery=document.getElementById("masterySummary");
  if(!list)return;
  try{const r=await fetch("/api/tutor/recommendations");if(!r.ok)throw new Error();const d=await r.json();
   list.innerHTML="";(d.recommendations||[]).forEach(item=>{const card=document.createElement("a");card.className="recommend-item";card.href=item.url;const meta=document.createElement("small");meta.textContent=item.kind+" · "+item.course;const title=document.createElement("b");title.textContent=item.title;const reason=document.createElement("span");reason.textContent=item.reason;card.append(meta,title,reason);list.appendChild(card);});
   if(mastery&&d.mastery?.length){mastery.innerHTML="";const h=document.createElement("b");h.textContent="Your learning progress";mastery.appendChild(h);d.mastery.forEach(m=>{const row=document.createElement("div");row.className="mastery-row";const label=document.createElement("span");label.textContent=m.course+" · "+m.progress+"% lessons"+(m.quiz_score===null?"":" · quiz "+m.quiz_score+"%");const track=document.createElement("div");track.className="mastery-track";const fill=document.createElement("i");fill.style.width=m.progress+"%";track.appendChild(fill);row.append(label,track);mastery.appendChild(row);});}
  }catch(e){list.textContent="Your recommendations are temporarily unavailable.";}
 }
 async function history(){try{const r=await fetch("/api/tutor/history");if(!r.ok)return;const d=await r.json();if(d.messages?.length){box.innerHTML="";d.messages.forEach(m=>bubble(m.content,m.role==="assistant"?"bot":"user",m.sources||[]));}}catch(e){}}
 document.querySelectorAll("[data-prompt]").forEach(b=>b.addEventListener("click",()=>{input.value=b.dataset.prompt;input.focus();}));
 form.addEventListener("submit",async e=>{
  e.preventDefault();const message=input.value.trim();if(!message)return;
  bubble(message,"user");input.value="";const wait=bubble("Checking your learning materials…","bot");send.disabled=true;
  try{const r=await fetch("/api/tutor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message})});const d=await r.json();wait.remove();if(!r.ok)bubble(d.error||"Tutor unavailable","bot",[],true);else {bubble(d.answer,"bot",d.sources||[]);if(d.recommendations?.length)loadRecommendations();}}
  catch(e){wait.remove();bubble("Connection problem. Please try again.","bot",[],true);}
  finally{send.disabled=false;input.focus();}
 });
 const clear=document.getElementById("clearTutor");
 if(clear)clear.addEventListener("click",async()=>{if(!confirm("Clear this conversation?"))return;await fetch("/api/tutor/history",{method:"DELETE"});box.innerHTML="";bubble("Conversation cleared. What would you like to learn next?","bot");});
 history();loadRecommendations();
 const voice=document.getElementById("voiceInput"), read=document.getElementById("readAloud"), voiceStatus=document.getElementById("voiceStatus");
 if(voice)voice.addEventListener("click",()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){voiceStatus.textContent="Speech input is not supported in this browser.";return;}const rec=new SR();rec.lang="en-IN";rec.interimResults=false;voiceStatus.textContent="Listening…";rec.onresult=e=>{input.value=e.results[0][0].transcript;input.focus();voiceStatus.textContent="Speech captured. Press Send when ready.";};rec.onerror=()=>voiceStatus.textContent="Could not capture speech. Try typing instead.";rec.onend=()=>{if(voiceStatus.textContent==="Listening…")voiceStatus.textContent="Ready.";};rec.start();});
 if(read)read.addEventListener("click",()=>{const last=[...box.querySelectorAll(".bubble.bot")].at(-1);if(!last||!window.speechSynthesis){voiceStatus.textContent="Read-aloud is not supported here.";return;}const utterance=new SpeechSynthesisUtterance(last.innerText);utterance.lang="en-IN";window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);});
});