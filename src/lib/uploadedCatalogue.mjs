import data from '../data/uploadedCatalogue.json' with {type:'json'};
import {CATEGORIES} from '../config/hoodStore.js';

export const uploadedProducts=data.products;
export const uploadedCategories=CATEGORIES.map((category,display_order)=>({
  ...category,id:category.slug,description:category.tag,display_order,is_accessory:false,is_active:true,
}));
export function filterUploadedProducts(products,{admin=false,categoryId=null,isAccessory=null}={}){
  return products.filter(product=>
    (admin||product.status==='published')&&
    (!categoryId||product.category_id===categoryId||product.categories?.slug===categoryId)&&
    (isAccessory===null||Boolean(product.categories?.is_accessory)===isAccessory)
  );
}
