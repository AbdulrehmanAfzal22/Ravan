import {text} from './store';
export function parseSlides(value){
 try{const list=JSON.parse(value);return Array.isArray(list)?list.filter(s=>s?.image).slice(0,5):[];}catch{return [];}
}
export function heroSlides(){
 const list=parseSlides(text.hero_slides);
 return list.length?list:[{image:text.hero_image,mobile:text.hero_image_mobile}];
}
