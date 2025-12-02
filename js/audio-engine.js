let audio=new Audio(); let ctx, src, analyser;
async function loadTrack(path){
 if(!ctx){
   ctx=new AudioContext();
   analyser=ctx.createAnalyser();
   analyser.fftSize=2048;
   setupEQ();
   setupDSP();
 }
 audio.src=path; await audio.play();
 if(src) src.disconnect();
 src=ctx.createMediaElementSource(audio);
 connectGraph();
 document.getElementById("player").classList.remove("hidden");
 animateWave(); animateSpectrogram();
}
