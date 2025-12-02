const trackList=document.getElementById("track-list");
fetch("playlist.json").then(r=>r.json()).then(list=>{
 list.forEach(t=>{
  let div=document.createElement("div");
  div.className="track";
  div.textContent=t.title;
  div.onclick=()=>loadTrack(t.src);
  trackList.appendChild(div);
 });
});
