let languages=[], currentCourse=null, currentLesson=null, cardIndex=0, quizState=null;
const $=id=>document.getElementById(id);
const store=JSON.parse(localStorage.getItem("linguaverse_progress")||"{}");
function save(){localStorage.setItem("linguaverse_progress",JSON.stringify(store))}
function show(id){document.querySelectorAll(".page").forEach(x=>x.classList.remove("active"));$(id).classList.add("active"); if(id==="progress")renderProgress(); window.scrollTo(0,0)}
async function boot(){languages=await fetch("/api/languages").then(r=>r.json());renderLanguages("learnList");renderLanguages("allLangList");}
function renderLanguages(id,q=""){let box=$(id); if(!box)return; q=q.toLowerCase(); box.innerHTML=languages.filter(x=>x.name.toLowerCase().includes(q)||x.code.toLowerCase().includes(q)).map(x=>`<div class="lang" onclick="loadCourse('${x.code}')"><b>${x.name}</b><small>${x.code.toUpperCase()} · tap to open</small></div>`).join("")}
async function loadCourse(code){currentCourse=await fetch("/api/course/"+code).then(r=>r.json());$("courseTitle").textContent=currentCourse.name;$("courseCode").textContent=(code).toUpperCase()+" COURSE";let g=$("lessonGrid");if(!currentCourse.lessons.length){g.innerHTML=`<div class="toolCard"><h3>Course engine ready</h3><p>This language is in the 110+ language catalog. To publish a complete native course, add verified lesson content for this language to the course data rather than inventing translations.</p><p class="muted">The platform already supports lessons, flashcards, quizzes, speech and progress tracking.</p></div>`}else{g.innerHTML=currentCourse.lessons.map((l,i)=>`<div class="lesson" onclick="openLesson(${i})"><div class="eyebrow">${l.level}</div><h3>${l.title}</h3><p>${l.items.length} practice items · lesson ${i+1}</p></div>`).join("")}show("course")}
function openCourse(){show("course")}
function openLesson(i){currentLesson=currentCourse.lessons[i];cardIndex=0;renderCard();show("lesson")}
function renderCard(){let l=currentLesson, item=l.items[cardIndex];$("lessonTitle").textContent=l.title;$("lessonLevel").textContent=l.level;$("lessonProgress").textContent=`${cardIndex+1} / ${l.items.length}`;$("cards").innerHTML=`<div class="phrase"><div class="target">${item[0]}</div><div class="meaning">${item[1]}</div><button class="speaker ghost" onclick="speak('${esc(item[0])}')">🔊 Hear phrase</button></div>`}
function esc(s){return s.replace(/'/g,"\\'")}
function nextCard(){if(cardIndex<currentLesson.items.length-1){cardIndex++;renderCard()}else{markDone(currentLesson.id);toast("Lesson complete 🎉");openCourse()}}
function prevCard(){if(cardIndex>0){cardIndex--;renderCard()}}
function speak(text){if(!("speechSynthesis"in window)){toast("Speech is not supported on this device");return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);speechSynthesis.speak(u)}
function speakCurrent(){if(currentLesson)speak(currentLesson.items[cardIndex][0]);else toast("Open a lesson first")}
function markDone(id){store[id]=Math.max(store[id]||0,1);save()}
function startQuiz(flash){if(!currentCourse||!currentCourse.lessons.length){toast("Choose English, বাংলা, العربية, हिन्दी or اردو first");show("learn");return}
let items=currentCourse.lessons.flatMap(l=>l.items.map(x=>({q:x[0],a:x[1]}))).slice(0,10);quizState={items,i:0,score:0,flash};renderQuiz();show("practice")}
function renderQuiz(){let z=quizState, x=z.items[z.i]; if(!x){$("quizArea").innerHTML=`<div class="quiz"><h3>Finished 🎉</h3><p>You scored <b>${z.score}/${z.items.length}</b>.</p><button class="primary" onclick="startQuiz(${z.flash})">Play again</button></div>`;return}
if(z.flash){$("quizArea").innerHTML=`<div class="quiz"><div class="eyebrow">FLASHCARD ${z.i+1}/${z.items.length}</div><h2>${x.q}</h2><p id="reveal" class="muted">Tap reveal to see the meaning.</p><button class="ghost" onclick="revealCard()">Reveal</button> <button class="ghost" onclick="speak('${esc(x.q)}')">🔊</button><button class="primary" onclick="quizNext(true)">I knew it</button></div>`}
else{let opts=[x.a,...z.items.filter((_,i)=>i!==z.i).sort(()=>Math.random()-.5).slice(0,3).map(y=>y.a)].sort(()=>Math.random()-.5);$("quizArea").innerHTML=`<div class="quiz"><div class="eyebrow">QUESTION ${z.i+1}/${z.items.length}</div><h2>${x.q}</h2><div class="answers">${opts.map(o=>`<button onclick="quizNext(${JSON.stringify(o===x.a)})">${o}</button>`).join("")}</div></div>`}}
function revealCard(){$("reveal").textContent=quizState.items[quizState.i].a}
function quizNext(ok){if(ok)quizState.score++;quizState.i++;renderQuiz()}
function renderProgress(){let done=Object.keys(store).length;let total=(currentCourse?.lessons?.length||10);let pct=Math.min(100,Math.round(done/Math.max(total,1)*100));$("progressBox").innerHTML=`<h3>Learning streak</h3><p class="muted">Completed lessons saved locally on this device.</p><div class="progressLine"><div class="bar"><i style="width:${pct}%"></i></div></div><p><b>${done}</b> completed lesson records</p><p class="muted">Your progress is private browser storage until you connect a real account/database.</p>`}
function toggleTheme(){document.body.classList.toggle("light");toast("Theme toggled")}
function toast(t){let x=$("toast");x.textContent=t;x.classList.add("show");setTimeout(()=>x.classList.remove("show"),1800)}
boot();
