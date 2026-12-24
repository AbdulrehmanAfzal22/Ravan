import {useState} from 'react';
import {Link} from 'react-router-dom';
import {supabase,money} from '../lib/supabase';
import {getCart,removeCartItem} from '../services/cart';
import {useQuery} from '../hooks/useQuery';
import './Checkout.css';
export default function Checkout(){
 const cart=useQuery(getCart,[]);
 const [error,setError]=useState(''),[busy,setBusy]=useState(false),[done,setDone]=useState('');
 const items=cart.data||[];
 async function submit(e){
  e.preventDefault();setBusy(true);setError('');
  const form=Object.fromEntries(new FormData(e.target));
  form.items=items.map(i=>({id:i.product_variants.products.id,size:i.product_variants.size,quantity:i.quantity}));
  const {data,error}=await supabase.rpc('place_order',{payload:form});
  setBusy(false);
  if(error)return setError(error.message);
  setDone(data);for(const i of items)await removeCartItem(i.variant_id);
 }
 if(done)return <section className="page hood-info"><h1>Order placed</h1><p className="lead">Your reference is {done.slice(0,8)}. Pay in cash when it arrives.</p><Link className="button outline" to="/shop">Continue shopping</Link></section>;
 if(!items.length)return <section className="page hood-info"><h1>Your bag is empty</h1><Link className="button outline" to="/shop">Browse the collection</Link></section>;
 return <section className="page hood-info"><h1>Checkout</h1>
  <p className="lead">Total {money(items.reduce((n,i)=>n+i.product_variants.products.price*i.quantity,0))}, cash on delivery.</p>
  <form className="checkout-form" onSubmit={submit}>
   {[['name','Full name'],['phone','Mobile (03001234567)'],['email','Email (optional)'],['city','City'],['address','Delivery address']].map(([name,label])=><label key={name}>{label}<input name={name} required={name!=='email'} type={name==='email'?'email':'text'} /></label>)}
   {error&&<p role="alert">{error}</p>}
   <button className="button" disabled={busy}>{busy?'Placing order…':'Place order'}</button>
  </form></section>;
}
