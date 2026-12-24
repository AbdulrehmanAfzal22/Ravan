import {createClient} from '@supabase/supabase-js';
export const initialAuthRedirect=null;
export const supabaseUrl='https://icrgbdajfavrdlyzbfly.supabase.co';
export const supabasePublishableKey='sb_publishable__JHmJyiKTo25mt6N008wcw_B0xVR6pJ';
export const SITE_URL='https://ravan-omega.vercel.app';
export const initialHash=window.location.hash;
// Email links that fall back to the home page are moved to the right screen.
if(window.location.pathname==='/'){
 const type=new URLSearchParams(initialHash.slice(1)).get('type');
 const path=type==='recovery'?'/auth/reset':type||initialHash.includes('error_code=')?'/auth/callback':'';
 if(path)window.history.replaceState(null,'',path+initialHash);
}
export const supabase=createClient(supabaseUrl,supabasePublishableKey);
export const imageUrl=path=>path&&(path.startsWith('/assets/')||path.startsWith('https://'))?path:null;
export const categoryImageUrl=imageUrl;
export function unwrap({data,error}){if(error)throw error;return data;}
export {money} from './money';
