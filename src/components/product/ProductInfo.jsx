import ProductPrice from '../ProductPrice';
import {Link} from 'react-router-dom';
import {ArrowUpRight,Truck} from 'lucide-react';

export default function ProductInfo({product,children}){
  const category=product.categories;

  return <section className="product-info" aria-labelledby="product-title">
    <nav className="product-breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to={category?.slug?`${category.is_accessory?'/accessories':'/collections'}/${encodeURIComponent(category.slug)}`:'/shop'}>{category?.name||'Collection'}</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span>
    </nav>
    <p className="product-info__category">{category?.name||'RAV’AN · Collection'}</p>
    <h1 id="product-title">{product.name}</h1>
    <p className="product-info__price"><ProductPrice product={product}/></p>
    <p className="product-info__description">{product.description}</p>
    {product.is_bundle&&<p className="product-options-note">One fixed price · Choose options for each included item</p>}
    {product.enquiry_only&&<p className="product-options-note">Enquire for pricing and options</p>}
    {children}
  </section>;
}