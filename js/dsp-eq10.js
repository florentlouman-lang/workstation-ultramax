let eqNodes=[]; const freqs=[31,62,125,250,500,1000,2000,4000,8000,16000];
function setupEQ(){
 const eqDiv=document.getElementById("eq10");
 freqs.forEach(f=>{
  let bi=ctx.createBiquadFilter();
  bi.type="peaking"; bi.frequency.value=f; bi.Q.value=1; bi.gain.value=0;
  eqNodes.push(bi);
  let s=document.createElement("input"); s.type="range"; s.min=-12; s.max=12; s.value=0;
  s.oninput=()=>bi.gain.value=parseFloat(s.value);
  eqDiv.appendChild(s);
 });
}
