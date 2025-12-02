function animateWave(){
 requestAnimationFrame(animateWave);
 let c=document.getElementById("waveform").getContext("2d");
 let arr=new Uint8Array(analyser.fftSize);
 analyser.getByteTimeDomainData(arr);
 c.clearRect(0,0,500,120);
 c.beginPath(); c.strokeStyle="#1db954";
 arr.forEach((v,i)=>{let x=i*(500/arr.length);let y=v/255*120;i?c.lineTo(x,y):c.moveTo(x,y);});
 c.stroke();
}
function animateSpectrogram(){
 requestAnimationFrame(animateSpectrogram);
 let c=document.getElementById("spectrogram").getContext("2d");
 let arr=new Uint8Array(analyser.frequencyBinCount);
 analyser.getByteFrequencyData(arr);
 c.clearRect(0,0,500,120);
 arr.forEach((v,i)=>{c.fillStyle=`rgb(${v},${v/2},${255-v})`;c.fillRect(i*(500/arr.length),120-v,2,v);});
}
