import {supabase,unwrap} from '../lib/supabase';

let sessionRequest;
export function ensureCartSession(){
  if(!sessionRequest){
    sessionRequest=(async()=>{
      const {session}=unwrap(await supabase.auth.getSession());
      if(!session)unwrap(await supabase.auth.signInAnonymously());
    })().finally(()=>{sessionRequest=null;});
  }
  return sessionRequest;
}

