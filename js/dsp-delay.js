let delayNode, delayTime=document.getElementById("delayTime");
function setupDSP(){
 delayNode=ctx.createDelay(1.0);
 delayTime.oninput=()=>delayNode.delayTime.value=parseFloat(delayTime.value);
}
