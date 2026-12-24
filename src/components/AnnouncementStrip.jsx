import {text} from '../lib/store';
import './AnnouncementStrip.css';


export default function AnnouncementStrip(){
 return <aside className="hood-announcement" aria-label="Store announcements">
  <div className="hood-announcement__track">
   {[0,1].map(copy=><ul className="hood-announcement__group" key={copy} aria-hidden={copy===1?true:undefined}>
    {(text.announcements||'').split('\n').map(message=><li key={message}>{message}</li>)}
   </ul>)}
  </div>
 </aside>;
}
