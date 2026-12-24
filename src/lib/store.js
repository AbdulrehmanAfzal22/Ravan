import {supabase,unwrap} from './supabase';
import {CATEGORIES,STORE_COLLECTIONS} from '../config/hoodStore';
export const text={};
export let products=[],categories=[];
const toProduct=row=>{
 const category=categories.find(c=>c.slug===row.category);
 return {...row,status:'published',category_id:row.category,categories:category,price_cents:row.price,
  product_images:row.photos.map((path,position)=>({id:row.id+position,path,alt:row.name,position})),
  product_variants:(row.sizes.length?row.sizes:['']).map(size=>({id:row.id+'::'+size,size,color:row.color,color_hex:row.color_hex,stock:row.stock,active:row.stock!==0}))};
};
export async function loadStore(){
 const [c,p,t]=await Promise.all([
  supabase.from('categories').select('*').order('sort_order'),
  supabase.from('products').select('*').eq('active',true).order('created_at',{ascending:false}),
  supabase.from('content').select('*')]);
 categories=unwrap(c).filter(x=>x.active).map(x=>({...x,id:x.slug,is_active:true,is_accessory:false,display_order:x.sort_order,description:x.tag}));
 products=unwrap(p).map(toProduct);
 for(const row of unwrap(t))text[row.key]=row.value;
 CATEGORIES.splice(0,CATEGORIES.length,...categories);
 STORE_COLLECTIONS.splice(0,STORE_COLLECTIONS.length,...categories.filter(x=>!x.parent).map(x=>({...x,categorySlugs:[x.slug,...categories.filter(k=>k.parent===x.slug).map(k=>k.slug)]})));
}
