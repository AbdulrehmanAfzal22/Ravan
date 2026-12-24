import {getProducts} from './catalog';

const KEY='hols-wishlist';
const readWishlist=()=>JSON.parse(localStorage.getItem(KEY)||'[]');

export async function getWishlist(){
  const saved=new Set(readWishlist());
  return (await getProducts()).filter(product=>saved.has(product.id)).map(product=>({product_id:product.id,products:product}));
}
export async function addToWishlist(userId,productId){
  localStorage.setItem(KEY,JSON.stringify([...new Set([...readWishlist(),productId])]));
}
export async function removeFromWishlist(userId,productId){
  localStorage.setItem(KEY,JSON.stringify(readWishlist().filter(id=>id!==productId)));
}
