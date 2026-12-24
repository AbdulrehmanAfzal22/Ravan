import {useState} from 'react';
import {Link} from 'react-router-dom';
import {supabase,SITE_URL} from '../lib/supabase';
import {heroSlides} from '../lib/slides';
import '../admin/Admin.css';
export default function AuthScreen(){
 const [mode,setMode]=useState('login'),[show,setShow]=useState(false),[status,setStatus]=useState(''),[failed,setFailed]=useState(false),[busy,setBusy]=useState(false);
 const change=m=>{setMode(m);setStatus('');setFailed(false);};
 const emailRedirectTo=SITE_URL+'/auth/callback';
 async function run(request,success){
  setBusy(true);setStatus('');
  const {error}=await request();
  setBusy(false);setFailed(!!error);setStatus(error?error.message:success);
 }
 function submit(e){
  e.preventDefault();
  const {email,password,name}=Object.fromEntries(new FormData(e.target));
  if(mode==='signup')run(()=>supabase.auth.signUp({email,password,options:{emailRedirectTo,data:{full_name:name}}}),'Check your inbox to verify your email.');
  else if(mode==='reset')run(()=>supabase.auth.resetPasswordForEmail(email,{redirectTo:SITE_URL+'/auth/reset'}),'If this email is registered, a reset link will be sent.');
  else run(()=>supabase.auth.signInWithPassword({email,password}),'');
 }
 const title={login:'Welcome back',signup:'Create your account',reset:'Reset your password'}[mode];
 return <main className="ravan-auth-page"><div className="ravan-auth-frame">
  <section className="ravan-auth-art"><img className="ravan-auth-hero" src={heroSlides()[0].mobile||heroSlides()[0].image} alt=""/><div className="ravan-auth-gradient"/><div className="ravan-auth-brand"><span>RAV’AN</span></div>
   <div className="ravan-auth-art-copy"><p>Timeless style. Distinctive you.</p><h2>Make room for <em>elegance.</em></h2><Link to="/shop">Explore the collection</Link></div></section>
  <section className="ravan-auth-form-side"><div className="ravan-auth-inner" key={mode}>
   <div className="ravan-auth-tabs"><button type="button" aria-pressed={mode!=='signup'} onClick={()=>change('login')}>Sign in</button><button type="button" aria-pressed={mode==='signup'} onClick={()=>change('signup')}>Create account</button></div>
   <h1>{title}</h1><p className="ravan-auth-intro">{mode==='login'?'Sign in to manage your orders and saved pieces.':mode==='signup'?'Save your favourites and make your next visit easier.':'We will email you a secure link.'}</p>
   <form className="ravan-account-form" onSubmit={submit}>
    {mode==='signup'&&<label>Full name<input name="name" required maxLength={150} autoComplete="name"/></label>}
    <label>Email address<input name="email" type="email" required autoComplete="email" placeholder="you@example.com"/></label>
    {mode!=='reset'&&<label>Password<span className="ravan-password-wrap"><input name="password" type={show?'text':'password'} required minLength={mode==='login'?1:8} autoComplete={mode==='login'?'current-password':'new-password'}/><button type="button" onClick={()=>setShow(!show)}>{show?'Hide':'Show'}</button></span></label>}
    {mode==='login'&&<button type="button" className="ravan-text-link ravan-forgot" onClick={()=>change('reset')}>Forgot password?</button>}
    <button className="ravan-main-button" disabled={busy}>{busy?'Please wait…':{login:'Sign in securely',signup:'Create my account',reset:'Send reset link'}[mode]}</button>
    {status&&<p role="status" className={'ravan-notice '+(failed?'is-error':'is-success')}>{status}</p>}
    {mode==='signup'&&<button type="button" className="ravan-text-link" onClick={e=>{const email=e.target.form.email.value;if(email)run(()=>supabase.auth.resend({type:'signup',email,options:{emailRedirectTo}}),'Confirmation email sent.');}}>Resend confirmation email</button>}
   </form>
   <p className="ravan-auth-footer">Just browsing? <Link to="/shop">Continue shopping</Link></p>
  </div></section></div></main>;
}
