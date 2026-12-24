import {useEffect,useState} from 'react';
import {Link,useLocation,useNavigate} from 'react-router-dom';
import {Search,X} from 'lucide-react';
import {products} from '../lib/store';
import {money} from '../lib/money';

export default function HeaderSearch(){
 const [open,setOpen]=useState(false),[query,setQuery]=useState(''),[top,setTop]=useState(0);
 const navigate=useNavigate(),{pathname}=useLocation();
 useEffect(()=>{setOpen(false);setQuery('');},[pathname]);
 const term=query.trim().toLowerCase();
 const found=term?products.filter(p=>[p.name,p.description,p.color,p.categories?.name].join(' ').toLowerCase().includes(term)):[];
 function toggle(event){
  setTop(event.currentTarget.closest('header').getBoundingClientRect().bottom);
  setOpen(!open);
 }
 function submit(event){event.preventDefault();setOpen(false);navigate('/search?q='+encodeURIComponent(query.trim()));}
 return <>
  <button type="button" className="luxury-header__action luxury-header__action--search" aria-label={open?'Close search':'Search the collection'} aria-expanded={open} onClick={toggle}>{open?<X size={19} strokeWidth={1.55}/>:<Search size={19} strokeWidth={1.55}/>}<span className="luxury-header__action-label">Search</span></button>
  {open&&<div className="header-search" style={{top}} onKeyDown={e=>e.key==='Escape'&&setOpen(false)}>
   <form role="search" onSubmit={submit}><input type="search" autoFocus aria-label="Search products" placeholder="Search abayas, colours, details…" value={query} onChange={e=>setQuery(e.target.value)}/><button>Search</button></form>
   {term&&<ul>{found.slice(0,5).map(p=><li key={p.id}><Link to={'/product/'+p.id} onClick={()=>setOpen(false)}><img src={p.product_images[0]?.path} alt=""/><span>{p.name}<small>{money(p.price_cents)}</small></span></Link></li>)}{!found.length&&<li className="header-search__empty">No pieces found.</li>}</ul>}
  </div>}
 </>;
}
