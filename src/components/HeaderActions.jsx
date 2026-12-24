import {Heart,ShoppingBag,User} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useAuth} from '../hooks/useAuth';
import {useCart} from '../hooks/useCart';
import './header-account.css';
import HeaderSearch from './HeaderSearch';

export default function HeaderActions(){
  const {cartUserId}=useAuth();
  const cart=useCart(cartUserId);
  const itemCount=cart.items.reduce((total,item)=>total+(Number(item.quantity)||0),0);
  const bagLabel=itemCount?`Shopping bag, ${itemCount} ${itemCount===1?'item':'items'}`:'Shopping bag';

  return <nav className="luxury-header__actions" aria-label="Shopping tools">
    <HeaderSearch/>
    <Link className="luxury-header__action luxury-header__action--wishlist" to="/wishlist" aria-label="Wishlist" title="Wishlist"><Heart size={19} strokeWidth={1.55}/><span className="luxury-header__action-label">Wishlist</span></Link>
    <Link className="luxury-header__action luxury-header__action--account" to="/account" aria-label={cartUserId?'My account':'Sign in'} title={cartUserId?'My account':'Sign in'}><User size={19} strokeWidth={1.55}/><span className="luxury-header__action-label">{cartUserId?'Account':'Sign in'}</span></Link>
    <Link className="luxury-header__action luxury-header__action--bag" to="/cart" aria-label={bagLabel} title={bagLabel}>
      <span className="luxury-header__bag-icon"><ShoppingBag size={19} strokeWidth={1.55}/>{itemCount>0&&<span className="luxury-header__bag-count" aria-hidden="true">{itemCount>99?'99+':itemCount}</span>}</span>
      <span className="luxury-header__action-label">Bag</span>
    </Link>
  </nav>;
}
