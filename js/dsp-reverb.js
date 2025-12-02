let convolver; 
fetch("ir/room.wav").then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(buf=>convolver.buffer=buf);
