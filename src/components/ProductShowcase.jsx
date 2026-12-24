import {useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowUpRight,ImageOff,Pause,Play} from 'lucide-react';
import {STORE_COLLECTIONS} from '../config/hoodStore';
import {matchesCollectionProduct} from '../lib/categoryMatching';
import {imageUrl} from '../lib/supabase';
import ProductPrice from './ProductPrice';

function ShowcaseCard({product,duplicate=false}){
  const photo=imageUrl(product.product_images?.[0]?.path);
  const colour=product.product_variants?.[0]?.color_hex;
  return <Link className="hood-colour-card" to={`/product/${product.id}`} aria-hidden={duplicate||undefined} tabIndex={duplicate?-1:undefined}>
    <div>
      {photo?<img src={photo} alt="" loading="lazy" decoding="async"/>:<ImageOff className="showcase-image-fallback" aria-hidden="true"/>}
      <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={15}/></span>
    </div>
    <h3>{colour&&<i style={{backgroundColor:colour}} aria-hidden="true"/>}{product.name}</h3>
    <p><ProductPrice product={product}/></p>
  </Link>;
}

export default function ProductShowcase({products}){
  const section=useRef(null);
  const [visible,setVisible]=useState(false);
  const [paused,setPaused]=useState(false);

  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    observer.observe(section.current);
    return ()=>observer.disconnect();
  },[]);

  const collections=STORE_COLLECTIONS.map(collection=>
    products.filter(product=>matchesCollectionProduct(product,collection))
  );
  const featured=[];
  const longestCollection=Math.max(...collections.map(collection=>collection.length));
  for(let index=0;index<longestCollection;index++){
    for(const collection of collections){
      if(collection[index]) featured.push(collection[index]);
    }
  }
  const included=new Set(featured.map(product=>product.id));
  const row=[...featured,...products.filter(product=>!included.has(product.id))];
  const loop=Array.from({length:Math.max(9,row.length)},(_,index)=>row[index%row.length]);

  return <section ref={section} id="product-showcase" className={`hood-section hood-colour-section hood-colour-section--animated product-showcase ${visible?'is-visible':''} ${paused?'is-paused':''}`} aria-labelledby="product-showcase-title">
    <div className="hood-section__heading">
      <h2 id="product-showcase-title">Style, <em>your <span className="heading-highlight">way.</span></em></h2>
      <div className="hood-colour-section__tools">
        <button type="button" className="hood-animation-toggle" onClick={()=>setPaused(!paused)} aria-label={paused?'Play product carousel':'Pause product carousel'}>
          {paused?<Play size={14}/>:<Pause size={14}/>}<span>{paused?'Play':'Pause'}</span>
        </button>
        <Link to="/shop">Shop all <span className="hood-arrow-bubble" aria-hidden="true"><ArrowUpRight size={15}/></span></Link>
      </div>
    </div>
    <nav className="showcase-collection-nav" aria-label="Shop collections">
      {STORE_COLLECTIONS.map(({slug,name,tag})=><Link key={slug} to={`/collections/${slug}`}>
        <strong>{name}</strong><span>{tag}</span><ArrowUpRight size={17} aria-hidden="true"/>
      </Link>)}
    </nav>
    <div className="hood-colour-marquee">
      <div className="hood-colour-lane" role="group" aria-label="Products from the RAV’AN catalogue">
        <div className="hood-colour-track" style={{animationDuration:`${Math.max(65,loop.length*5)}s`}}>
          <div className="hood-colour-group">{loop.map((product,index)=><ShowcaseCard key={index} product={product} duplicate={index>=row.length}/>)}</div>
          <div className="hood-colour-group" aria-hidden="true">{loop.map((product,index)=><ShowcaseCard key={index} product={product} duplicate/>)}</div>
        </div>
      </div>
    </div>
  </section>;
}
