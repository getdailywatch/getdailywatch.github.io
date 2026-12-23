document.querySelectorAll('article').forEach(a=>{
 const row=a.querySelector('.share'),msg=a.dataset.title+'\n'+a.dataset.link+'\n\nFrom the Daily Watch, a free morning email of end-times news.';
 row.querySelector('[data-do=text]').href='sms:?&body='+encodeURIComponent(msg);
 row.querySelector('[data-do=email]').href='mailto:?subject='+encodeURIComponent('From the Daily Watch')+'&body='+encodeURIComponent(msg);
 const b=row.querySelector('[data-do=copy]');b.onclick=async()=>{let ok=true;
  try{await navigator.clipboard.writeText(msg)}catch{const t=document.createElement('textarea');t.value=msg;document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}
  b.textContent=ok?'Copied!':'Could not copy';setTimeout(()=>b.textContent='Copy',2000)};
 row.hidden=false});
// Arriving at one story (a shared link, or a verse in the email): show its verse too.
const here=document.getElementById(location.hash.slice(1));if(here?.matches('article'))here.querySelector('details')?.setAttribute('open','');