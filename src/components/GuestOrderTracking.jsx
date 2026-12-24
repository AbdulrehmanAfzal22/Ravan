import {useState} from 'react';
import {trackGuestOrder} from '../services/orders';

const trackingFormat=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export default function GuestOrderTracking({receipt}){
  const [id,setId]=useState(receipt?.trackingId||'');
  const [order,setOrder]=useState(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);

  async function submit(event){
    event.preventDefault();
    if(busy)return;
    setOrder(null);
    setError('');
    const trackingId=id.trim();
    if(!trackingFormat.test(trackingId)){
      setError('Enter the complete tracking ID shown after guest checkout.');
      return;
    }
    setBusy(true);
    try{
      const result=await trackGuestOrder(trackingId);
      if(result)setOrder(result);
      else setError('No guest order matches that tracking ID. Check it and try again.');
    }catch{
      setError('Tracking is temporarily unavailable. Please try again.');
    }finally{
      setBusy(false);
    }
  }

  return <section className="order-card" aria-labelledby="guest-tracking-heading">
    {receipt&&<div role="status">
      <h2>Order #{receipt.orderNumber} received</h2>
      <p>Save this tracking ID to check your order from any device.</p>
      <p><code style={{overflowWrap:'anywhere'}}>{receipt.trackingId}</code></p>
    </div>}
    <h2 id="guest-tracking-heading">Track a guest order</h2>
    <form onSubmit={submit}>
      <label htmlFor="guest-tracking-id">Tracking ID</label>
      <input id="guest-tracking-id" value={id} onChange={event=>setId(event.target.value)} autoComplete="off" spellCheck={false} maxLength={64} disabled={busy} required/>
      <button className="button" type="submit" disabled={busy}>{busy?'Checking…':'Check order status'}</button>
    </form>
    {error&&<p role="alert">{error}</p>}
    {order&&<p role="status">Order #{order.order_number} · <strong>{order.status}</strong></p>}
  </section>;
}
