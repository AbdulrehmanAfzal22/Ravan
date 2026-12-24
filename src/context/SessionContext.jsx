import {createContext,useContext,useEffect,useState} from 'react';
import {supabase} from '../lib/supabase';
const Context=createContext(null);
export function SessionProvider({children}){
 const [state,set]=useState({user:null,admin:false,loading:true,error:''});
 useEffect(()=>{
  const apply=async session=>{const user=session?.user||null;const admin=user?(await supabase.rpc('am_admin')).data===true:false;set({user,admin,loading:false,error:''});};
  const {data:{subscription}}=supabase.auth.onAuthStateChange((e,session)=>{setTimeout(()=>apply(session),0)});
  return()=>subscription.unsubscribe();
 },[]);
 return <Context.Provider value={{...state,cartUserId:state.user?.id}}>{children}</Context.Provider>;
}
export const useSession=()=>useContext(Context);
