import {products,categories} from '../lib/store';
export async function getProducts(admin=false,categoryId=null){return products.filter(p=>!categoryId||p.category_id===categoryId);}
export const getProductsByCategory=async id=>id?getProducts(false,id):[];
export const getProduct=async id=>products.find(p=>p.id===id)||null;
export const getCategories=async()=>categories;
export const getActiveCategories=getCategories;
