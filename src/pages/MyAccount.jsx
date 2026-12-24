import {useState} from 'react';
import {Link} from 'react-router-dom';
import AuthScreen from './AuthScreen';
import {supabase,money,unwrap,imageUrl} from '../lib/supabase';
import {useSession} from '../context/SessionContext';
import {useQuery} from '../hooks/useQuery';
import {getWishlist,removeFromWishlist} from '../services/wishlist';
const NAV=[['overview','Overview','◈'],['orders','Orders','▣'],['wishlist','Wishlist','♡'],['profile','Profile','♙']];
export default function MyAccount(){
 const {user,admin,loading}=useSession();
 const [tab,setTab]=useState('overview'),[notice,setNotice]=useState(''),[removed,setRemoved]=useState([]);
 const orders=useQuery(async()=>user?unwrap(await supabase.from('orders').select('*').eq('user_id',user.id).order('created_at',{ascending:false})):[],[user?.id]);
 const wish=useQuery(getWishlist,[]);
 if(loading)return <main className="ravan-account-page" role="status">Loading your account…</main>;
 if(!user)return <AuthScreen/>;
 const list=orders.data||[],saved=(wish.data||[]).filter(w=>!removed.includes(w.product_id));
 const name=user.user_metadata?.full_name||user.email.split('@')[0];
 const card=o=><article className="ravan-account-card ravan-order-card" key={o.id}><div><h3>Order {o.id.slice(0,8)}</h3><span>{o.status}</span></div><p>{new Date(o.created_at).toLocaleDateString('en-PK')} · {money(o.total)}<br/>{o.items.map(i=>i.name+' × '+i.quantity).join(', ')}</p></article>;
 async function save(e){
  e.preventDefault();
  const {error}=await supabase.auth.updateUser({data:Object.fromEntries(new FormData(e.target))});
  setNotice(error?error.message:'Profile saved.');
 }
 return <main className="ravan-account-page"><div className="ravan-account-shell">
  <header className="ravan-account-hero"><div className="ravan-avatar">{name[0].toUpperCase()}</div><div><p>My RAV’AN</p><h1>Hello, <em>{name}</em></h1><span>{user.email}</span></div>{admin&&<Link className="ravan-admin-link" to="/admin">Admin dashboard</Link>}</header>
  <div className="ravan-account-layout">
   <aside className="ravan-account-nav"><nav>{NAV.map(([key,label,icon])=><button key={key} className={tab===key?'is-current':''} onClick={()=>setTab(key)}><span>{icon}</span>{label}</button>)}<button onClick={()=>supabase.auth.signOut()}><span>↪</span>Sign out</button></nav></aside>
   <section className="ravan-account-content" key={tab}>
    <h2>{NAV.find(n=>n[0]===tab)[1]}</h2>
    {orders.error&&<p className="ravan-notice is-error">Your orders could not load.</p>}
    {tab==='overview'&&<><div className="ravan-account-stats">{[['orders','Orders',list.length],['orders','In progress',list.filter(o=>!['completed','cancelled'].includes(o.status)).length],['wishlist','Saved pieces',saved.length]].map(([to,label,n])=><button key={label} onClick={()=>setTab(to)}><strong>{n}</strong><span>{label}</span></button>)}</div>{list[0]?card(list[0]):<div className="ravan-account-card"><h3>No orders yet</h3><p>Orders placed while signed in appear here.</p><Link className="ravan-main-button" to="/shop">Start shopping</Link></div>}</>}
    {tab==='orders'&&(list.length?list.map(card):<div className="ravan-account-card"><p>No orders yet.</p></div>)}
    {tab==='wishlist'&&(saved.length?<div className="ravan-wish-grid">{saved.map(({product_id,products:p})=><article className="ravan-account-card" key={product_id}><Link to={'/product/'+product_id}><img src={imageUrl(p.product_images[0]?.path)} alt=""/><h3>{p.name}</h3></Link><p>{money(p.price_cents)}</p><button className="ravan-text-link" onClick={async()=>{await removeFromWishlist(null,product_id);setRemoved([...removed,product_id]);}}>Remove</button></article>)}</div>:<div className="ravan-account-card"><p>Your wishlist is empty.</p></div>)}
    {tab==='profile'&&<form className="ravan-account-card ravan-account-form" onSubmit={save}><label>Full name<input name="full_name" defaultValue={user.user_metadata?.full_name||''}/></label><label>Phone / WhatsApp<input name="phone" defaultValue={user.user_metadata?.phone||''}/></label><label>Email<input value={user.email} readOnly/></label><button className="ravan-main-button">Save profile</button>{notice&&<p role="status" className="ravan-notice is-success">{notice}</p>}</form>}
   </section></div></div></main>;
}
