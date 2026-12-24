import CommerceOrderItem from '../components/commerce/CommerceOrderItem';
import GuestOrderTracking from "../components/GuestOrderTracking";
import { Link,useLocation } from "react-router-dom";
import {useAuth} from '../hooks/useAuth';
import { useQuery } from "../hooks/useQuery";
import { getCustomerOrders } from "../services/orders";
import { Loading, ErrorState, Empty } from "../components/Feedback";
import { money } from "../lib/supabase";

import {orderHelpLink} from '../config/hoodStore';

export default function Orders() {
  const {user}=useAuth();
  return <OrderHistory key={user?.id} user={user}/>;
}

function OrderHistory({user}){
  const q = useQuery(() => (user ? getCustomerOrders(user.id) : []), [user?.id]);

  const {state}=useLocation();
  const receipt=state?.guestReceipt;
  const orders=q.data||[];

  return (
    <div className="page orders-page">
      <h1>Order history</h1>
      <GuestOrderTracking key={receipt?.trackingId} receipt={receipt}/>
      {!user&&<p><Link to="/login?returnTo=%2Forders">Sign in</Link> to see orders attached to your account.</p>}
      {user&&q.loading&&!q.data&&<Loading label="Loading your orders…" />}
      {user&&q.error&&<ErrorState error={q.error} retry={q.refresh} />}
      {user&&!q.loading&&!q.error&&!orders.length&&<Empty title="No orders yet" text="Your order history will appear here once you check out." />}
      {user&&orders.map((order) => (
        <article key={order.id} className="order-card">
          <header>
            <div>
              <strong>Order #{order.order_number}</strong>
              <span className={"badge " + order.status}>{order.status}</span>
            </div>
            <span>{new Date(order.created_at).toLocaleDateString()}</span>
          </header>
          {order.order_items?.map(item=><CommerceOrderItem key={item.id} item={item} currency={order.currency}/>)}
          <footer>
            <strong>{money(order.total_cents,order.currency)}</strong>
            <Link to={`/order-confirmation/${order.id}`}>View details →</Link>
            <a href={orderHelpLink(order)} target="_blank" rel="noreferrer">Get help with this order</a>
          </footer>
        </article>
      ))}
    </div>
  );
}
