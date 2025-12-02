let comp, compThresh=document.getElementById("compThresh");
function setupDSP(){
 comp=ctx.createDynamicsCompressor();
 comp.threshold.value=-24;
 compThresh.oninput=()=>comp.threshold.value=parseFloat(compThresh.value);
}
