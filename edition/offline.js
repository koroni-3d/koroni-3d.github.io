// GitHub Pages serves the normal web files. Only on explicit request, join
// the same local assets into a portable HTML. Never read or post an album.


 (()=>{
  const mime='text/html;charset=utf-8';
  const base=new URL('./',location.href);
  const bytesToURL=(blob,type)=>new Promise((resolve,reject)=>{
   const reader=new FileReader();
   reader.onerror=()=>reject(reader.error);reader.onabort=reject;
   reader.onload=()=>resolve(reader.result);
   reader.readAsDataURL(blob.slice(0,blob.size,type))
  });
  const sha=async data=>{
   const digest=await crypto.subtle.digest('SHA-256',data);
   return Array.from(new Uint8Array(digest),c=>c.toString(16).padStart(2,'0')).join('')
  };
  async function get(name,size,expected){
   const url=new URL(name,base);
   if(name.startsWith('edition/')||name==='koroni.js'||["assets/materials/plateia-light-08.png","assets/materials/plateia-probes-08.webp","assets/views/athinaikonin.webp","assets/views/kollitiria.webp","assets/views/periptero.webp","assets/views/plw3.webp","assets/views/rachel.webp","assets/views/savvasin.webp"].includes(name))url.searchParams.set('v','08-fcd34d39db');
   if(!url.href.startsWith(base.href)||url.origin!==location.origin)throw Error('Local resource required');
   for(let tries=0;;tries++){
    try{
     const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:tries?'reload':'default',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(105000):undefined});
     if(!r.ok)throw Error('HTTP '+r.status);
     const blob=await r.blob();
     if(size&&size!==blob.size)throw Error('Incomplete file');
     if(expected&&globalThis.crypto?.subtle&&await sha(await blob.arrayBuffer())!==expected)throw Error('File changed');
     return blob
    }catch(error){
     if(tries>=2)throw Error(name+' · '+error.message);
     await new Promise(resolve=>setTimeout(resolve,250+450*tries))
    }
   }
  }
  async function assemble(progress=()=>{}){
   const info=JSON.parse(await (await get('edition/contents.json')).text());
   if(info.version!==1||!info.files?.length||info.files.length>8192)throw Error('Edition');
   const [head,app]=await Promise.all([get('edition/start.txt',...info.header),get('koroni.js',...info.program)]);
   const fileParts=Array(info.files.length);
   let count=0,current=0,loaded=0,failed=false;
   progress(0,info.files.length,0,info.media);
   async function fetchPart(){
    while(!failed&&current<info.files.length){
     const n=current++,[key,type,size,hash]=info.files[n];
     if(!/^[a-zA-Z0-9._/-]+$/.test(key)||key.includes('..')||key.startsWith('/'))throw Error('Invalid asset');
     const blob=await get('assets/'+key,size,hash);
     if(failed)return;
     const data=await bytesToURL(blob,type);
     if(!data.startsWith('data:'+type+';base64,'))throw Error(key);
     fileParts[n]=new Blob([n?',':'',JSON.stringify(key),':',JSON.stringify(data)]);
     progress(++count,info.files.length,loaded+=size,info.media)
    }
   }
   try{await Promise.all(Array.from({length:6},fetchPart))}catch(e){failed=true;throw e}
   const program=(await app.text()).replace(/<\/script/gi,'<\\/script');
   const body=new Blob([head,...fileParts,'};</script><script id="koroniApp">',program,'</script></body></html>\n'],{type:mime});
   if(info.size!==body.size)throw Error('Final size');
   return body
  }
  let pending;
  globalThis.KoroniStandalone=fn=>{
   if(!pending)pending=assemble(fn).finally(()=>{pending=null});
   return pending
  };
  const page=document.getElementById('editionBuilder');
  if(!page)return;
  const lang=new URLSearchParams(location.search).get('lang')==='de'?'de':'el';
  const el=lang==='el';
  document.documentElement.lang=lang;
  const text=(a,b)=>el?a:b;
  document.title=text('Κορώνη · Αποθήκευση','Koroni · Speichern');
  for(const node of document.querySelectorAll('[data-el]'))node.textContent=node.dataset[lang];
  page.querySelector('#tour').href='./?lang='+lang;
  const start=page.querySelector('button'),bar=page.querySelector('progress'),out=page.querySelector('output'),result=page.querySelector('#finished');
  let previous;
  start.addEventListener('click',async()=>{
   try{
    start.disabled=true;bar.hidden=false;bar.value=0;
    out.textContent=text('Προετοιμασία…','Vorbereitung …');
    const blob=await globalThis.KoroniStandalone((n,total,bytes,media)=>{
     bar.max=media;bar.value=bytes;
     out.textContent=n+' / '+total+' · '+Math.round(bytes*100/media)+' %'
    });
    if(previous)URL.revokeObjectURL(previous);
    result.href=previous=URL.createObjectURL(blob);result.hidden=false;start.hidden=true;
    bar.hidden=true;out.textContent=text('Έτοιμο','Bereit')+' · '+(blob.size/1048576).toFixed(1)+' MiB';
    result.focus();result.click()
   }catch(e){
    bar.hidden=true;start.disabled=false;
    start.textContent=text('Νέα προσπάθεια','Erneut versuchen');
    out.textContent=text('Η λήψη διακόπηκε. Δοκίμασε ξανά ή επίλεξε τη μικρή έκδοση.','Die Übertragung wurde unterbrochen. Versuche es erneut oder lade die kleine Ausgabe.')+' ('+e.message+')'
   }
  })
 })();


