import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,Instagram,Play,X} from 'lucide-react';
import {imageUrl} from '../lib/supabase';
import '../styles/instagram-embeds.css';

const posts=[
  {type:'p',id:'Df2mt73CHSG',cover:'hols-navy-abaya-with-embroidered-cuffs'},
  {type:'p',id:'DfquQ8ujHsA',cover:'hols-plum-abaya-with-side-detail'},
  {type:'p',id:'DfmigqsDAgp',cover:'hols-sage-abaya-with-tonal-stitching'},
  {type:'reel',id:'DflkwT7Jaai',cover:'hols-black-floral-panel-abaya'},
  {type:'p',id:'DfjpF9cjLCX',cover:'hols-dusty-pink-floral-abaya'},
];

export default function InstagramPostEmbeds({products}){
  const track=useRef(null);
  const [edges,setEdges]=useState({start:true,end:false});
  const [preview,setPreview]=useState(null);

  function updateEdges(){
    const element=track.current;
    if(!element)return;
    setEdges({
      start:element.scrollLeft<3,
      end:element.scrollLeft+element.clientWidth>=element.scrollWidth-3,
    });
  }

  useEffect(()=>{
    const observer=new ResizeObserver(updateEdges);
    observer.observe(track.current);
    updateEdges();
    return ()=>observer.disconnect();
  },[]);

  function move(direction){
    const element=track.current;
    const step=element.children[1].offsetLeft-element.firstElementChild.offsetLeft;
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollBy({left:direction*step,behavior:reducedMotion?'instant':'smooth'});
  }

  return <section className="hood-section hood-instagram-embeds" aria-labelledby="hood-instagram-title">
    <div className="hood-section__heading">
      <h2 id="hood-instagram-title">From our <em>Instagram.</em></h2>
      <div className="hood-instagram-controls" aria-label="Instagram carousel controls">
        <button type="button" onClick={()=>move(-1)} disabled={edges.start} aria-label="Previous Instagram posts"><ArrowLeft size={18}/></button>
        <button type="button" onClick={()=>move(1)} disabled={edges.end} aria-label="Next Instagram posts"><ArrowRight size={18}/></button>
      </div>
    </div>
    <div className="hood-instagram-embeds__grid" ref={track} onScroll={updateEdges} role="region" aria-label="Instagram posts and reels" tabIndex={0}>
      {posts.map(({type,id,cover},index)=>{
        const link=`https://www.instagram.com/${type}/${id}/`;
        const isReel=type==='reel';
        const isOpen=preview===id;
        const photo=products.find(product=>product.id===cover)?.product_images[0];
        const mediaLabel=isReel?'Instagram reel':'Instagram post';
        return <article key={id}>
          <div className="hols-instagram-media">
            {isOpen?<iframe src={link+'embed/'} title={`${mediaLabel} ${index+1}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen/>
              :<a className="hols-instagram-cover" href={link} target="_blank" rel="noreferrer" aria-label={`Open ${mediaLabel} ${index+1}`}>
                {photo&&<img src={imageUrl(photo.path)} alt="" loading="lazy" decoding="async"/>}
                <span className="hols-instagram-cover-label"><Instagram size={18} aria-hidden="true"/> {isReel?'Reel':'Post'}</span>
              </a>}
          </div>
          <footer>
            <button type="button" onClick={()=>setPreview(isOpen?null:id)} aria-label={isOpen?`Close preview of ${mediaLabel} ${index+1}`:`Preview ${mediaLabel} ${index+1}`}>
              {isOpen?<X size={14}/>:<Play size={14}/>} {isOpen?'Close preview':'Preview'}
            </button>
            <a href={link} target="_blank" rel="noreferrer">{isReel?'Watch reel':'View post'} <ArrowUpRight size={14} aria-hidden="true"/></a>
          </footer>
        </article>;
      })}
    </div>
  </section>;
}
