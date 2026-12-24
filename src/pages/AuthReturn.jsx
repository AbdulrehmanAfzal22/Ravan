import {useState} from 'react';
import {Link} from 'react-router-dom';
import {supabase,initialHash} from '../lib/supabase';
import {useSession} from '../context/SessionContext';
import '../admin/Admin.css';
export default function AuthReturn({reset}){
 const {user,admin,loading}=useSession();
 const [message,setMessage]=useState(''),[done,setDone]=useState(false),[busy,setBusy]=useState(false);
 const linkError=new URLSearchParams(initialHash.slice(1)).get('error_description');
 async function save(e){
  e.preventDefault();setBusy(true);
  const {password,again}=Object.fromEntries(new FormData(e.target));
  if(password!==again){setBusy(false);return setMessage('The passwords do not match.');}
  const {error}=await supabase.auth.updateUser({password});
  setBusy(false);setMessage(error?error.message:'Password updated.');setDone(!error);
 }
 let body;
 if(loading)body=<p>Checking your link…</p>;
 else if(linkError||!user)body=<><h1>Link not valid</h1><p>{linkError||'This link has expired or was already used. If you just confirmed your email, sign in.'}</p><Link to="/account">Go to sign in</Link></>;
 else if(!reset)body=<><h1>Email confirmed</h1><p>You are signed in as {user.email}.</p><Link to={admin?'/admin':'/account'}>{admin?'Open the dashboard':'Go to your account'}</Link></>;
 else body=<><h1>New password</h1>{!done&&<><label>New password<input name="password" type="password" minLength="8" autoComplete="new-password" required/></label><label>Repeat password<input name="again" type="password" minLength="8" autoComplete="new-password" required/></label><button disabled={busy}>Save password</button></>}<p role="status">{message}</p>{done&&<Link to={admin?'/admin':'/account'}>Continue</Link>}</>;
 return <div className="adm-login"><form onSubmit={save}>{body}</form></div>;
}
