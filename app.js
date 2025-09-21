const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<textarea id="txt">hello world + september/2025</textarea><button id="enc">Encode</button><button id="dec">Decode</button>';
function encode(){const t=document.getElementById('txt').value;out.textContent=encodeURIComponent(t);} 
function decode(){const t=document.getElementById('txt').value;try{out.textContent=decodeURIComponent(t);}catch(e){out.textContent='Invalid encoded text';}}
ui.onclick=e=>{if(e.target.id==='enc')encode();if(e.target.id==='dec')decode()};encode();
