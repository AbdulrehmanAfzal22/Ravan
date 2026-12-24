import {ChevronDown} from 'lucide-react';

export default function ProductAccordion({product}){
  const sections=[
    {title:'Description',content:product.description||'Product details will be shared soon.'},
    {title:'Materials',content:product.materials||product.ingredients||'Contact us for fabric details.'},
    {title:'Shipping',content:'Cash on delivery.'},
    {title:'Care instructions',content:product.care||'Contact us for care instructions.'},
  ];

  return <section className="product-accordion" aria-label="Product details">{sections.map((section,index)=><details key={section.title} open={index===0}><summary><span>{section.title}</span><ChevronDown size={17}/></summary><p>{section.content}</p></details>)}</section>;
}