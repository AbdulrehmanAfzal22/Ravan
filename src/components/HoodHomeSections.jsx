import {Link} from 'react-router-dom';
import {ArrowUpRight,Package} from 'lucide-react';
import {STORE_COLLECTIONS} from '../config/hoodStore';
import {imageUrl} from '../lib/supabase';
import LuxuryProductCard from './LuxuryProductCard';
import {matchesCollectionProduct} from '../lib/categoryMatching';

export function ShopByCategory({products=[]}){
  return <section className="ravan-editorial-collections" id="categories" aria-label="Shop by category">
    {STORE_COLLECTIONS.map(collection=>{
      const product=products.find(item=>matchesCollectionProduct(item,collection)&&item.product_images?.[0]?.path);
      const photo=imageUrl(product?.product_images?.[0]?.path);
      return <Link key={collection.slug} to={`/collections/${collection.slug}`}
        className={`ravan-editorial-collection ravan-editorial-collection--${collection.slug}`}>
        <img src={collection.image||photo||undefined} alt="" decoding="async" loading="lazy"/>
        <span>{collection.name}</span>
      </Link>;
    })}
  </section>;
}

export function HomeProductSection({title,eyebrow,products=[],loading,error,retry,emptyText,link='/shop',id}){return <section className="hood-section hood-home-products" id={id}><div className="hood-section__heading"><div>{eyebrow&&<p className="hood-kicker">{eyebrow}</p>}<h2>{title}</h2></div><Link to={link}>View all <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link></div>{loading?<p className="hood-section__empty" role="status">Loading the collection…</p>:error?<div className="hood-section__empty" role="alert"><p>We couldn’t load these pieces.</p><button className="button outline" onClick={retry}>Try again</button></div>:products.length?<div className="hood-home-products__grid">{products.slice(0,4).map(p=><LuxuryProductCard product={p} key={p.id}/>)}</div>:<div className="hood-section__empty"><Package size={27}/><p>{emptyText}</p><Link to={link}>Explore the shop <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={14}/></span></Link></div>}</section>;}
export {default as CustomerReviews} from './CustomerReviews';
