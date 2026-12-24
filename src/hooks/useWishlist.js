import {addToWishlist,getWishlist,removeFromWishlist} from '../services/wishlist';
import {useQuery} from './useQuery';

export function useWishlist(userId,{enabled=true}={}){
  const query=useQuery(()=>enabled?getWishlist():[],[userId,enabled]);
  return {
    ...query,
    items:query.data||[],
    add:async productId=>{await addToWishlist(userId,productId);if(enabled)await query.refresh();},
    remove:async productId=>{await removeFromWishlist(userId,productId);await query.refresh();},
  };
}