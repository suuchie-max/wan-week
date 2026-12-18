;(async()=>{
 const role=location.pathname.endsWith('family.html')?'mom':'kid'
 const name='wan.v1.'+role
 const raw=location.hash.slice(1)||localStorage.getItem(name)||document.cookie.split('; ').find(x=>x.startsWith(name+'='))?.split('=')[1]
 if(!/^[a-f0-9]{64}$/.test(raw||''))throw Error()
 const {api,url}={"url":"https://bskgcmiggastkarbvfly.supabase.co","api":"sb_publishable_CZrjee9q1p-8ipcqUKfESA_ooAfsuvH"}
 const token=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw))),x=>x.toString(16).padStart(2,'0')).join('')
 const cache=name+'.app.'+token
 let source=localStorage.getItem(cache)
 const update=async()=>{
  const r=await fetch(url+'/rest/v1/app_data?select=data&family_id=eq.'+token+'&key=eq.bundle',{headers:{apikey:api,'x-family-token':token},cache:'no-store',signal:AbortSignal.timeout(15000)})
  if(!r.ok)throw Error()
  return (await r.json())[0].data
 }
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(raw.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt'])
 async function openApp(b64){
  const buf=Uint8Array.from(atob(b64),x=>x.charCodeAt(0))
  return crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},key,buf.slice(12))
 }
 if(source)update().then(async next=>{if(next!==source){await openApp(next);localStorage.setItem(cache,next)}}).catch(()=>{})
 else source=await update()
 const src=await openApp(source)
 localStorage.setItem(cache,source)
 localStorage.setItem(name,raw)
 document.cookie=name+'='+raw+'; Max-Age=31536000; Path='+location.pathname.replace(/[^/]*$/,'')+'; Secure; SameSite=Strict'
 const script=document.createElement('script')
 script.textContent=new TextDecoder().decode(src)
 document.body.append(script)
 if('serviceWorker' in navigator)navigator.serviceWorker.register('./worker.js').catch(()=>{})
})().catch(()=>{document.querySelector('main').textContent='通信できる場所で、専用QRコードをSafariで開き直してください。'})
