// minimal click seek
document.getElementById("waveform").onclick=e=>{
 let rect=e.target.getBoundingClientRect();
 let x=e.clientX-rect.left;
 let ratio=x/rect.width;
 audio.currentTime=audio.duration*ratio;
};
