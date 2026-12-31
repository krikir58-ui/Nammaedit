let words=[],capEl=document.getElementById('cap'),v=document.getElementById('v');
function go(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('show'));let e=document.getElementById(id);if(e)e.classList.add('show');let f=document.getElementById('pageEditVideoFull');if(f&&id!=='pageEditVideoFull')f.classList.remove('show');window.scrollTo(0,0)}
function toast(m){let t=document.getElementById('toast');if(t){t.innerText=m;t.style.display='block';setTimeout(()=>t.style.display='none',2000)}else alert(m)}
document.getElementById('file').onchange=async e=>{
let file=e.target.files[0];if(!file)return;
let _url=URL.createObjectURL(file);
v.src=_url;v.pause();capEl.innerHTML='';words=[];
try{mainSrc=_url;let _ev=document.getElementById('evVid');if(_ev){_ev.src=_url;_ev.dataset.curSrc=_url;}}catch(err){}
openInnerEdit();
let txtEl=document.getElementById('txt');if(txtEl)txtEl.innerText='Caption loading da...';
try{
if(!window.tr){let m=await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2');window.tr=await m.pipeline('automatic-speech-recognition','Xenova/whisper-tiny');}
let ctx=new AudioContext({sampleRate:16000});let audio=await ctx.decodeAudioData(await file.arrayBuffer());
let langEl=document.getElementById('lang');
let out=await window.tr(audio.getChannelData(0),{language:langEl?langEl.value:'ta',task:'transcribe',chunk_length_s:30,stride_length_s:5,return_timestamps:'word'});
words=out.chunks||[];if(txtEl)txtEl.innerText='Ready da, play pannu da';
v.ontimeupdate=()=>{let t=v.currentTime,h='';words.forEach(x=>{if(x.timestamp[0]<=t){let now=t<=(x.timestamp[1]||x.timestamp[0]+.6);h+=now?`<span style="color:transparent;-webkit-text-stroke:2px #facc15">${x.text}</span>`:`<span>${x.text}</span>`}});capEl.innerHTML=h.toUpperCase()};
}catch(err){if(txtEl)txtEl.innerText='❌ '+err.message}
};
async function exportVideo(){if(!v.src){alert('First video select pannu da');return}go('exportPage');let cv=document.getElementById('cv');cv.width=v.videoWidth||720;cv.height=v.videoHeight||1280;let cx=cv.getContext('2d');let stream=cv.captureStream(30);let rec=new MediaRecorder(stream,{mimeType:'video/webm'});let ch=[];rec.ondataavailable=e=>ch.push(e.data);rec.onstop=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(ch,{type:'video/webm'}));a.download='namba-edit.webm';a.click()};rec.start();v.currentTime=0;await v.play();let iv=setInterval(()=>{cx.drawImage(v,0,0,cv.width,cv.height);cx.font='900 '+(capEl.style.fontSize||'28px')+' Arial';cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='#fff';cx.strokeText(capEl.innerText,cv.width/2,cv.height*0.85,cv.width*0.9);if(v.ended){clearInterval(iv);rec.stop()}},33)}
