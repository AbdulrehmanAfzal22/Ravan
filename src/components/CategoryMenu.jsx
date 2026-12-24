import {useEffect,useRef,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {categories} from '../lib/store';
import './CategoryMenu.css';

export const openCategories=event=>{event?.preventDefault();window.dispatchEvent(new Event('ravan-categories'));};

export default function CategoryMenu(){
 const dialog=useRef(null);
 const [expanded,setExpanded]=useState('');
 const {pathname,search}=useLocation();
 const close=()=>dialog.current?.close();
 useEffect(()=>{
  const open=()=>{setExpanded('');if(!dialog.current.open)dialog.current.showModal();};
  window.addEventListener('ravan-categories',open);
  return()=>window.removeEventListener('ravan-categories',open);
 },[]);
 useEffect(()=>{close();},[pathname,search]);
 const groups=[
  {slug:'new-in',name:'New In',links:[['Just Landed','/shop?sort=newest'],['Best Sellers','/shop?edit=best-sellers']]},
  ...categories.filter(c=>!c.parent).map(c=>{
   const children=categories.filter(k=>k.parent===c.slug);
   return {slug:c.slug,name:c.name,to:'/collections/'+c.slug,links:children.length?[['View all '+c.name,'/collections/'+c.slug],...children.map(k=>[k.name,'/collections/'+k.slug])]:[]};
  }),
 ];
 return <dialog ref={dialog} className="category-menu" aria-label="Categories" onClick={e=>e.target===e.currentTarget&&close()}>
  <header><h2>Categories</h2><button type="button" aria-label="Close categories" onClick={close}>×</button></header>
  <ul>{groups.map(group=><li key={group.slug}>
   {group.links.length?<>
    <button type="button" className="category-menu__row" aria-expanded={expanded===group.slug} onClick={()=>setExpanded(expanded===group.slug?'':group.slug)}>{group.name}<span aria-hidden="true">{expanded===group.slug?'−':'+'}</span></button>
    {expanded===group.slug&&<ul>{group.links.map(([label,to])=><li key={to}><Link to={to} onClick={close}>{label}</Link></li>)}</ul>}
   </>:<Link className="category-menu__row" to={group.to} onClick={close}>{group.name}</Link>}
  </li>)}</ul>
 </dialog>;
}
