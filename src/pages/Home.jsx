import {useProducts} from '../hooks/useProducts';
import ProductShowcase from '../components/ProductShowcase';
import LuxuryHero from '../components/LuxuryHero';
import WhyChooseUs from '../components/WhyChooseUs';
import LuxuryNewsletter from '../components/LuxuryNewsletter';
import {ShopByCategory,HomeProductSection} from '../components/HoodHomeSections';

export default function Home(){
  const query=useProducts();
  const products=query.data||[];
  const shared={loading:query.loading&&!query.data,error:query.error,retry:query.refresh};
  const newest=[...products].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
  const bestSellers=products.filter(product=>product.best_seller);
  const featured=products.filter(product=>product.featured);

  return <>
    <LuxuryHero/>
    <ShopByCategory products={products}/>
    {featured.length>0&&<HomeProductSection id="featured" title={<>Featured <em className="heading-highlight">Pieces.</em></>} eyebrow="The collection" products={featured} {...shared}/>}
    {products.length>0&&<ProductShowcase products={products}/>}
    {bestSellers.length>0&&<HomeProductSection id="best-sellers" title={<>Best <em className="heading-highlight">Sellers.</em></>} eyebrow="Customer favourites" products={bestSellers} link="/shop?edit=best-sellers" {...shared}/>}
    <WhyChooseUs/>
    <HomeProductSection id="new-arrivals" link="/shop?sort=newest" title={<>Just <em className="heading-highlight">Landed.</em></>} products={newest} {...shared} emptyText="Product photos and details are coming soon."/>
        <LuxuryNewsletter/>
  </>;
}
