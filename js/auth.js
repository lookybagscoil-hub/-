'use strict';
(async () => {
 const URL_PROJECT='https://iwjihsdknkzlgfqfsujm.supabase.co';
 const PUBLIC_KEY='sb_publishable_ZUws-DKHhMvuetH2Uw0Azw_rYWgOE8B';
 const page=document.body.dataset.page;
 const byId=id=>document.getElementById(id);
 const form=byId('auth-form'), status=byId('auth-status'), submit=form?.querySelector('button[type=submit]');
 const isAuth=['login','account'].includes(page);
 const socialButtons=[...document.querySelectorAll('[data-provider]')];
 const setStatus=(message,kind='info')=>{if(status){status.textContent=message;status.dataset.kind=kind;status.hidden=false;}};
 const ready=()=>{if(status?.dataset.kind==='loading')status.hidden=true;if(submit)submit.disabled=false;socialButtons.forEach(b=>b.disabled=false);};
 const href=file=>new URL(file,location.href).href;
 const showAccountLink=logged=>{document.querySelectorAll('.header-account,.mobile-account,.footer-account').forEach(a=>{a.href=logged?'account.html':'login.html';});const dot=document.querySelector('.account-dot');if(dot)dot.hidden=!logged;};
 function guest(){if(page!=='account')return;byId('account-loading').hidden=true;byId('account-content').hidden=true;byId('account-guest').hidden=false;}
 async function loadSdk(){
  if(window.supabase?.createClient)return true;
  for(const url of ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.89.0','https://unpkg.com/@supabase/supabase-js@2.89.0']){
   await new Promise(resolve=>{const s=document.createElement('script');let t;const done=()=>{clearTimeout(t);s.onload=s.onerror=null;resolve();};s.src=url;s.onload=done;s.onerror=done;t=setTimeout(()=>{s.remove();done();},7000);document.head.append(s);});
   if(window.supabase?.createClient)return true;
  }
  return false;
 }
 if(isAuth)setStatus('טוען את שירות ההתחברות…','loading');
 if(!await loadSdk()){if(isAuth){guest();setStatus('לא ניתן לטעון את שירות ההתחברות. בדקי את חיבור האינטרנט ורענני את הדף.','error');const retry=document.createElement('button');retry.type='button';retry.className='auth-retry';retry.textContent='ניסיון נוסף';retry.onclick=()=>location.reload();status.after(retry);}return;}

 if(location.protocol==='file:'){if(isAuth){guest();setStatus('יש לפתוח את החנות דרך שרת מקומי או כתובת האתר, ולא כקובץ.','error');}return;}
 const client=window.supabase.createClient(URL_PROJECT,PUBLIC_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce'}});
 const auth=client.auth;
 let busy=false;
 function errorText(err){const map={provider_disabled:'שירות ההתחברות טרם הופעל. נסי דרך אחרת.',signup_disabled:'ההרשמה אינה זמינה כעת.',over_request_rate_limit:'יותר מדי ניסיונות. נסי שוב מאוחר יותר.'};return map[err?.code]||(err?.status===429?'יותר מדי ניסיונות. נסי שוב מאוחר יותר.':'לא ניתן להשלים את הפעולה כרגע. בדקי את החיבור ונסי שוב.');}
 const error=err=>setStatus(errorText(err),'error');
 function guarded(fn,button=submit){return async e=>{e?.preventDefault();if(busy)return;busy=true;if(button){button.disabled=true;button.setAttribute('aria-busy','true');}try{await fn();}catch(err){error(err);}finally{busy=false;if(button){button.disabled=false;button.removeAttribute('aria-busy');}}};}
 function renderUser(user){byId('account-loading').hidden=true;byId('account-guest').hidden=true;byId('account-content').hidden=false;byId('account-email').textContent=user.email||'';byId('full-name').value=String(user.user_metadata?.full_name||user.user_metadata?.name||'');ready();}
 auth.onAuthStateChange((event,session)=>{showAccountLink(Boolean(session));if(page==='account'&&event==='SIGNED_OUT')guest();});
 if(!isAuth)return;
 if(page==='login'){
  socialButtons.forEach(button=>button.addEventListener('click',guarded(async()=>{
   const provider=button.dataset.provider;
   if(provider!=='google')return;
   const {data,error:err}=await auth.signInWithOAuth({provider,options:{redirectTo:href('login.html'),skipBrowserRedirect:true}});
   if(err)throw err;
   if(!data?.url)throw new Error('Missing OAuth URL');
   location.assign(data.url);
  },button)));
  const query=new URLSearchParams(location.search), fragment=new URLSearchParams(location.hash.slice(1));
  if(query.has('error')||fragment.has('error')){setStatus('ההתחברות לא הושלמה. נסי שוב או בחרי דרך התחברות אחרת.','error');history.replaceState(null,'',location.pathname);}
 }
 if(page==='account'){
  form.addEventListener('submit',guarded(async()=>{const full_name=byId('full-name').value.trim();if(!full_name){setStatus('יש להזין שם מלא.','error');return;}const {data,error:err}=await auth.updateUser({data:{full_name}});if(err)throw err;renderUser(data.user);setStatus('הפרטים נשמרו בהצלחה.','success');}));
  byId('logout').addEventListener('click',guarded(async()=>{const {error:err}=await auth.signOut({scope:'local'});if(err)throw err;location.replace('login.html');},byId('logout')));
 }
 (async()=>{try{
  const {data,error:err}=await auth.getSession();if(err)throw err;
  const session=data.session;showAccountLink(Boolean(session));
  if(page==='account'){if(!session){guest();return;}const {data:verified,error:verifyError}=await auth.getUser();if(verifyError||!verified.user){guest();if(verifyError)error(verifyError);return;}renderUser(verified.user);return;}
  if(session){location.replace('account.html');return;}ready();
 }catch(err){if(page==='account')guest();error(err);if(page==='login')ready();}})();
})();
