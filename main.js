let words=[];
function go(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('show'));let e=document.getElementById(id);if(e)e.classList.add('show');let f=document.getElementById('pageEditVideoFull');if(f&&id!=='pageEditVideoFull')f.classList.remove('show');window.scrollTo(0,0)}
function toast(m){let t=document.getElementById('toast');if(t){t.innerText=m;t.style.display='block';setTimeout(()=>t.style.display='none',2000)}else alert(m)}
document.getElementById('file').onchange=e=>{
let file=e.target.files[0];if(!file)return;
let url=URL.createObjectURL(file);
try{mainSrc=url;}catch(err){}
let ev=document.getElementById('evVid');
if(ev){ev.src=url;ev.dataset.curSrc=url;}
let v=document.getElementById('v');if(v)v.src=url;
openInnerEdit();
toast('Video vandhuduchu da');
};
async function exportVideo(){
let v=document.getElementById('evVid')||document.getElementById('v');
if(!v||!v.src){alert('First video select pannu da');return}
go('exportPage');
let cv=document.getElementById('cv');cv.width=v.videoWidth||720;cv.height=v.videoHeight||1280;
let cx=cv.getContext('2d');let stream=cv.captureStream(30);let rec=new MediaRecorder(stream,{mimeType:'video/webm'});let ch=[];
rec.ondataavailable=e=>ch.push(e.data);
rec.onstop=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(ch,{type:'video/webm'}));a.download='namba-edit.webm';a.click()};
rec.start();v.currentTime=0;await v.play();
let iv=setInterval(()=>{cx.drawImage(v,0,0,cv.width,cv.height);if(v.ended){clearInterval(iv);rec.stop()}},33);
}
