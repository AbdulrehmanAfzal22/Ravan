import {getProducts} from './catalog';

const KEY='hols-cart';
const readCart=()=>JSON.parse(localStorage.getItem(KEY)||'{}');

export function notifyCartChanged(source){
  window.dispatchEvent(new CustomEvent('maison:cart-changed',{detail:{source}}));
}

function saveCart(cart, source){
  localStorage.setItem(KEY,JSON.stringify(cart));
  notifyCartChanged(source);
}

export async function getCart(){
  const cart=readCart();
  const products=await getProducts();
  return products.flatMap(product=>(product.product_variants||[])
    .filter(variant=>cart[variant.id])
    .map(variant=>({variant_id:variant.id,quantity:cart[variant.id],product_variants:{...variant,products:product}})));
}
export async function addToCart(variantId,quantity=1){
  const cart=readCart();
  cart[variantId]=Math.min(99,(cart[variantId]||0)+quantity);
  saveCart(cart);
}
export async function updateCartItem(variantId,quantity,source){
  const cart=readCart();
  if(cart[variantId])cart[variantId]=Math.max(1,Math.min(99,quantity));
  saveCart(cart,source);
}
export async function removeCartItem(variantId,source){
  const cart=readCart();
  delete cart[variantId];
  saveCart(cart,source);
}
