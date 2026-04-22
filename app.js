const chat=document.getElementById('chat'); const mic=document.getElementById('mic');

function add(text,type){ const d=document.createElement('div'); d.className='msg '+type; d.innerText=text; chat.appendChild(d); chat.scrollTop=chat.scrollHeight; }

async function send(text){ add(text,'user');

const r=await fetch('/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:text})}); const d=await r.json();

streamEffect(d.reply); speakChunks(d.reply); }

// 🧠 STREAM EFFECT (как будто AI печатает) function streamEffect(text){ const d=document.createElement('div'); d.className='msg ai'; chat.appendChild(d);

let i=0; const speed=15;

function type(){ if(i<text.length){ d.innerText+=text[i++]; setTimeout(type,speed); } } type(); }

// 🔊 РАЗБИВАЕМ РЕЧЬ НА ЧАСТИ (живой эффект) async function speakChunks(text){ const parts=text.match(/.{1,120}/g);

for(const part of parts){ const r=await fetch('/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:part})}); const blob=await r.blob(); const url=URL.createObjectURL(blob); const audio=new Audio(url);

await new Promise(res=>{
  audio.onended=res;
  audio.play();
});

} }

// 🎤 HOLD TALK let rec; mic.onmousedown=start; mic.onmouseup=stop; mic.ontouchstart=start; mic.ontouchend=stop;

function start(){ const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition; rec = new SpeechRecognition(); rec.lang = navigator.language;

rec.onresult=e=>{ const text=e.results[0][0].transcript; send(text); };

rec.start(); wave(true); }

function stop(){ if(rec) rec.stop(); wave(false); }

function wave(on){ const w=document.getElementById('wave'); w.innerText=on?"🎙️ listening...":""; }

