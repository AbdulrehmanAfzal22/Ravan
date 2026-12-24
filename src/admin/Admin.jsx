import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {supabase,money,unwrap} from '../lib/supabase';
import {useSession} from '../context/SessionContext';
import './Admin.css';
import {parseSlides} from '../lib/slides';
import AuthScreen from '../pages/AuthScreen';
const GROUPS={Workspace:['Overview','Analytics'],Commerce:['Products','Categories','Inventory','Orders'],'Customer service':['Customers','Newsletter'],Content:['Homepage banner','Media','Website content']};
const ICONS={'Homepage banner':'▣',Overview:'◈',Analytics:'▥',Products:'▦',Categories:'▤',Inventory:'▧',Orders:'▣',Customers:'♙',Newsletter:'✉',Media:'▨','Website content':'⚙'};
const whatsapp=phone=>'https://wa.me/'+phone.replace(/^0/,'92').replace(/\D/g,'');
const STATUSES=['pending','confirmed','processing','shipped','completed','cancelled'];
async function upload(file){
 const path=crypto.randomUUID()+'.'+file.type.split('/')[1];
 unwrap(await supabase.storage.from('media').upload(path,file));
 return supabase.storage.from('media').getPublicUrl(path).data.publicUrl;
}
export default function Admin(){
 const {user,admin,loading}=useSession();
 if(loading)return <p className="adm-login">Loading…</p>;
 if(!user)return <AuthScreen/>;
 if(!admin)return <div className="adm-login"><p>This account is not an administrator.</p><button onClick={()=>supabase.auth.signOut()}>Sign out</button></div>;
 return <Panel/>;
}
function Panel(){
 const {user}=useSession();
 const [dark,setDark]=useState(false),[tab,setTab]=useState('Overview'),[data,setData]=useState({products:[],categories:[],orders:[],content:[],subscribers:[]}),[form,setForm]=useState(null),[status,setStatus]=useState(''),[search,setSearch]=useState('');
 async function load(){
  const get=async(table,column,ascending=true)=>unwrap(await supabase.from(table).select('*').order(column,{ascending}));
  try{const [products,categories,orders,content,subscribers]=await Promise.all([get('products','created_at',false),get('categories','sort_order'),get('orders','created_at',false),get('content','sort_order'),get('subscribers','created_at',false)]);setData({products,categories,orders,content,subscribers});}
  catch(e){setStatus(e.message);}
 }
 useEffect(()=>{load()},[]);
 async function act(request,done='Saved.'){
  setStatus('Saving…');
  try{const rows=unwrap(await request().select());if(!rows.length)throw Error('Nothing changed. Check your access.');setStatus(done);await load();return true;}
  catch(e){setStatus(e.message);return false;}
 }
 const {products,categories,orders,content,subscribers}=data;
 const open=value=>{setForm(value);setStatus('');window.scrollTo(0,0);};
 async function save(e){
  e.preventDefault();
  const {table,key,id,row}=form;
  const values={...row};
  if(table==='products'){
   values.price=Math.round(Number(row.price)*100);values.stock=row.stock===''||row.stock==null?null:Number(row.stock);
   values.sizes=String(row.sizes).split(',').map(s=>s.trim()).filter(Boolean);
  }else{values.parent=row.parent||null;values.sort_order=Number(row.sort_order)||0;values.slug=id||row.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
  if(await act(()=>id?supabase.from(table).update(values).eq(key,id):supabase.from(table).insert(values)))setForm(null);
 }
 const set=(name,value)=>setForm(f=>({...f,row:{...f.row,[name]:value}}));
 async function pick(files,done){setStatus('Uploading…');try{const urls=[];for(const file of files)urls.push(await upload(file));done(urls);setStatus('Uploaded. Press save to publish.');}catch(e){setStatus(e.message);}}
 const field=(name,label,type='text')=><label key={name}>{label}{type==='area'?<textarea value={form.row[name]??''} onChange={e=>set(name,e.target.value)}/>:type==='check'?<input type="checkbox" checked={!!form.row[name]} onChange={e=>set(name,e.target.checked)}/>:<input type={type} min="0" step="any" required={['name','price'].includes(name)} value={form.row[name]??''} onChange={e=>set(name,e.target.value)}/>}</label>;
 const newProduct={name:'',description:'',category:categories[0]?.slug,photos:[],price:'',stock:'',sizes:'',color:'',color_hex:'',featured:false,best_seller:false,active:true};
 const editProduct=p=>open({table:'products',key:'id',id:p?.id,row:p?{...p,price:p.price/100,sizes:p.sizes.join(', ')}:newProduct});
 const editCategory=c=>open({table:'categories',key:'slug',id:c?.slug,row:c?{...c}:{name:'',tag:'',image:'',parent:'',sort_order:categories.length,active:true}});
 const remove=(table,key,id)=>confirm('Delete permanently?')&&act(()=>supabase.from(table).delete().eq(key,id),'Deleted.');
 const customers=Object.values(orders.reduce((all,o)=>{const c=all[o.phone]||={...o,count:0,spent:0};c.count++;if(o.status!=='cancelled')c.spent+=o.total;return all;},{}));
 const go=t=>{setTab(t);setForm(null);setStatus('');setSearch('');};
 const has=(...values)=>values.some(v=>String(v||'').toLowerCase().includes(search.toLowerCase()));
 const count=list=>Object.entries(list.reduce((all,key)=>(all[key]=(all[key]||0)+1,all),{}));
 const bars=(title,rows)=><section className="admin-box"><h2>{title}</h2>{rows.length?rows.map(([label,n])=><div className="admin-bar" key={label}><div><span>{label}</span><strong>{n}</strong></div><span className="admin-bar-track"><i style={{width:n/Math.max(...rows.map(r=>r[1]))*100+'%'}}/></span></div>):<p>No data yet.</p>}</section>;
 const media=[...new Set([...parseSlides(content.find(c=>c.key==='hero_slides')?.value).flatMap(s=>[s.image,s.mobile]),...content.filter(c=>c.kind==='image').map(c=>c.value),...products.flatMap(p=>p.photos),...categories.map(c=>c.image)].filter(Boolean))];
 return <div data-theme={dark?'dark':'light'}><main className="admin-shell"><aside className="admin-side"><Link to="/" className="admin-brand" reloadDocument>RAV’<em>AN</em><small>Management studio</small></Link><nav>{Object.entries(GROUPS).map(([group,tabs])=><div className="admin-nav-group" key={group}><small>{group}</small>{tabs.map(t=><button key={t} aria-current={t===tab?'page':undefined} onClick={()=>go(t)}><span className="admin-nav-icon" aria-hidden="true">{ICONS[t]}</span>{t}</button>)}</div>)}</nav><Link to="/" reloadDocument>View storefront</Link><button onClick={()=>supabase.auth.signOut()}>Sign out</button></aside>
 <div className="admin-content"><header className="admin-top"><div><small>RAV’AN / {tab}</small><h1>{tab}</h1></div><div className="admin-top-controls"><button className="admin-theme" aria-label="Toggle dark mode" onClick={()=>setDark(!dark)}>{dark?'☀':'☾'}</button><span className="admin-user"><b>{user.email[0].toUpperCase()}</b><span>{user.email}</span></span></div></header>{status&&<p className="admin-status" role="status">{status}</p>}
 {form&&<form className="admin-box commerce-form" onSubmit={save}><h2>{form.id?'Edit':'New'} {form.table==='products'?'product':'category'}</h2>{field('name','Name')}
  {form.table==='products'?<>{field('description','Description','area')}<label>Category<select value={form.row.category} onChange={e=>set('category',e.target.value)}>{categories.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>{field('price','Price (PKR)','number')}{field('stock','Stock (blank = not tracked)','number')}{field('sizes','Sizes, separated by commas')}{field('color','Colour')}{field('color_hex','Colour code, e.g. #172146')}
   <label>Photos<input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={e=>pick(e.target.files,urls=>setForm(f=>({...f,row:{...f.row,photos:[...f.row.photos,...urls]}})))}/></label>
   <div className="admin-photos">{form.row.photos.map(src=><figure key={src}><img src={src} alt=""/><button type="button" onClick={()=>set('photos',form.row.photos.filter(x=>x!==src))}>Remove</button></figure>)}</div>
   {field('featured','Featured','check')}{field('best_seller','Best seller','check')}{field('active','Published','check')}</>
  :<>{field('tag','Short description')}<label>Inside category<select value={form.row.parent||''} onChange={e=>set('parent',e.target.value)}><option value="">None (shows on home page)</option>{categories.filter(c=>!c.parent&&c.slug!==form.id).map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>{field('sort_order','Display order','number')}
   <label>Image<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>pick(e.target.files,([url])=>set('image',url))}/></label>{form.row.image&&<img className="admin-cover-preview" src={form.row.image} alt=""/>}{field('active','Visible','check')}</>}
  <div className="admin-toolbar"><button className="button button-primary">Save</button><button type="button" className="button button-outline" onClick={()=>setForm(null)}>Cancel</button></div></form>}
 {tab==='Overview'&&<><div className="admin-kpis">{[['Products',products.length],['Categories',categories.length],['Pending orders',orders.filter(o=>o.status==='pending').length],['Customers',customers.length],['Subscribers',subscribers.length],['Low stock',products.filter(p=>p.stock!=null&&p.stock<=5).length]].map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div><section className="admin-box"><h2>Recent orders</h2>{orders.length?orders.slice(0,5).map(o=><div className="admin-line" key={o.id}>{o.customer_name}<span className="admin-pill">{o.status}</span></div>):<p>No orders yet.</p>}</section><section className="admin-box"><h2>Catalogue readiness</h2><div className="admin-line"><span>Unknown stock</span><strong>{products.filter(p=>p.stock==null).length}</strong></div><button className="button button-primary" onClick={()=>go('Products')}>Manage catalogue</button></section></>}
 {tab==='Analytics'&&<><div className="admin-kpis">{[['Orders',orders.length],['Completed sales',money(orders.filter(o=>o.status==='completed').reduce((n,o)=>n+o.total,0))],['Cancelled',orders.filter(o=>o.status==='cancelled').length]].map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div><div className="admin-split">{bars('Orders by status',count(orders.map(o=>o.status)))}{bars('Orders by city',count(orders.map(o=>o.city)))}</div></>}
 {tab==='Products'&&<><div className="admin-toolbar"><input placeholder="Search products" value={search} onChange={e=>setSearch(e.target.value)}/><button className="button button-primary" onClick={()=>editProduct()}>Add product</button></div><div className="admin-box admin-scroll"><table><thead><tr><th>Product</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead><tbody>{products.filter(p=>has(p.name)).map(p=><tr key={p.id}><td><span className="admin-product">{p.photos[0]&&<img src={p.photos[0]} alt=""/>}{p.name}</span></td><td>{money(p.price)}</td><td>{p.stock??'Unknown'}</td><td>{p.active?'Published':'Hidden'}</td><td><button onClick={()=>editProduct(p)}>Edit</button> <button onClick={()=>act(()=>supabase.from('products').update({active:!p.active}).eq('id',p.id))}>{p.active?'Hide':'Publish'}</button> <button onClick={()=>remove('products','id',p.id)}>Delete</button></td></tr>)}</tbody></table></div></>}
 {tab==='Categories'&&<><button className="button button-primary" onClick={()=>editCategory()}>Add category</button><div className="admin-box">{categories.map(c=><div className="admin-line" key={c.slug}><span className="admin-product">{c.image&&<img src={c.image} alt=""/>}{c.name}</span><span>{products.filter(p=>p.category===c.slug).length} products</span><span><button onClick={()=>editCategory(c)}>Edit</button> <button onClick={()=>remove('categories','slug',c.slug)}>Delete</button></span></div>)}</div></>}
 {tab==='Inventory'&&<div className="admin-box admin-scroll"><table><thead><tr><th>Product</th><th>Stock</th><th>Save</th></tr></thead><tbody>{products.map(p=><StockRow key={p.id+':'+p.stock} p={p} save={stock=>act(()=>supabase.from('products').update({stock}).eq('id',p.id),'Stock updated.')}/>)}</tbody></table></div>}
 {tab==='Orders'&&<div className="admin-box">{orders.length?orders.map(o=><article className="admin-order" key={o.id}><h3>{o.customer_name} · {o.id.slice(0,8)}</h3><div className="admin-contact-grid"><div><small>Email</small><strong>{o.email||'Not provided'}</strong></div><div><small>Phone / WhatsApp</small><strong>{o.phone}</strong></div><div><a className="admin-whatsapp" href={whatsapp(o.phone)} target="_blank" rel="noreferrer">☎ WhatsApp</a></div><div><small>Placed</small><strong>{new Date(o.created_at).toLocaleString('en-PK')}</strong></div><div className="admin-contact-address"><small>Delivery address</small><span>{o.address}, {o.city}</span></div></div><ul>{o.items.map((i,n)=><li key={n}>{i.name} {i.size&&'(size '+i.size+')'} × {i.quantity}</li>)}</ul><p><strong>{money(o.total)}</strong> · cash on delivery</p><label>Status <select value={o.status} onChange={e=>act(()=>supabase.from('orders').update({status:e.target.value}).eq('id',o.id),'Order status updated.')}>{STATUSES.map(x=><option key={x}>{x}</option>)}</select></label></article>):<p>No orders yet.</p>}</div>}
 {tab==='Customers'&&<div className="admin-box"><div className="admin-customer-top"><h2>Customer directory ({customers.length})</h2><input type="search" placeholder="Search name, email or phone" value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="admin-customer-grid">{customers.filter(c=>has(c.customer_name,c.email,c.phone)).map(c=><article className="admin-customer-card" key={c.phone}><header><span className="admin-customer-avatar">{c.customer_name[0].toUpperCase()}</span><div><h3>{c.customer_name}</h3><small>{c.user_id?'Registered customer':'Guest customer'}</small></div></header><div className="admin-contact-grid"><div><small>Phone</small><strong>{c.phone}</strong></div><div><small>Orders</small><strong>{c.count}</strong></div><div><small>Total</small><strong>{money(c.spent)}</strong></div><div className="admin-contact-address"><small>Latest delivery address</small><span>{c.address}, {c.city}</span></div></div><a className="admin-whatsapp" href={whatsapp(c.phone)} target="_blank" rel="noreferrer">☎ WhatsApp</a></article>)}</div>{!customers.length&&<p>No customers with orders yet.</p>}</div>}
 {tab==='Newsletter'&&<div className="admin-box">{subscribers.length?subscribers.map(n=><div className="admin-line" key={n.email}>{n.email}<button onClick={()=>remove('subscribers','email',n.email)}>Remove</button></div>):<p>No subscribers yet.</p>}</div>}
 {tab==='Media'&&<div className="admin-box"><label>Upload image files<input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={e=>pick(e.target.files,urls=>navigator.clipboard.writeText(urls.join('\n')).catch(()=>{}))}/></label><div className="admin-photos">{media.map(url=><div key={url}><img src={url} alt=""/><button onClick={()=>navigator.clipboard.writeText(new URL(url,location.origin).href).then(()=>setStatus('Image URL copied.'),()=>setStatus('Could not copy URL.'))}>Copy URL</button></div>)}</div></div>}
 {tab==='Homepage banner'&&<SlideManager content={content} act={act} setStatus={setStatus}/>}
 {tab==='Website content'&&content.filter(c=>!/^hero_(image|slides|interval)/.test(c.key)).map(c=><ContentRow key={c.key+c.value} item={c} pick={pick} save={value=>act(()=>supabase.from('content').update({value}).eq('key',c.key))}/>)}
 </div></main></div>;
}
function SlideManager({content,act,setStatus}){
 const [busy,setBusy]=useState(false);
 const value=key=>content.find(c=>c.key===key)?.value;
 const slides=parseSlides(value('hero_slides'));
 const write=(key,next,message)=>act(()=>supabase.from('content').update({value:next}).eq('key',key),message);
 const publish=(next,message)=>write('hero_slides',JSON.stringify(next),message);
 async function run(task){setBusy(true);try{await task();}catch(error){setStatus(error.message);}setBusy(false);}
 async function choose(event,apply){
  const files=[...event.target.files];event.target.value='';
  if(!files.length)return;
  if(files.some(file=>file.size>5*1024*1024))return setStatus('Each photo must be under 5 MB.');
  await run(async()=>{setStatus('Uploading…');const urls=[];for(const file of files)urls.push(await upload(file));await apply(urls);});
 }
 const change=(index,patch)=>slides.map((slide,i)=>i===index?{...slide,...patch}:slide);
 function move(index,step){const next=[...slides];[next[index],next[index+step]]=[next[index+step],next[index]];run(()=>publish(next,'Order updated.'));}
 const picker=(label,onChange,multiple)=><label>{label}<input type="file" multiple={multiple} disabled={busy} accept="image/png,image/jpeg,image/webp" onChange={onChange}/></label>;
 return <>
  <section className="admin-box"><h2>Homepage slider ({slides.length} of 5)</h2><p>Add 2 to 5 photos for a slider. Changes are published straight away. Computer photos work best wide (about 2172 × 724).</p>
   <label>Seconds per slide <select value={value('hero_interval')||'4'} disabled={busy} onChange={e=>run(()=>write('hero_interval',e.target.value,'Speed updated.'))}><option>3</option><option>4</option><option>5</option></select></label>
   {slides.length<5?picker('Add photos',e=>choose(e,async urls=>{if(slides.length+urls.length>5)throw Error('You can have up to 5 slides.');await publish([...slides,...urls.map(image=>({image,mobile:''}))],'Slides added.');}),true):<p>Delete a slide to add another.</p>}
  </section>
  {slides.map((slide,index)=><section className="admin-box" key={index+slide.image}><h2>Slide {index+1}</h2>
   <div className="admin-slide"><figure><img className="admin-banner" src={slide.image} alt=""/><figcaption>Computer</figcaption></figure><figure><img className="admin-banner" src={slide.mobile||slide.image} alt=""/><figcaption>Phone{slide.mobile?'':' (same photo)'}</figcaption></figure></div>
   {picker('Replace computer photo',e=>choose(e,([image])=>publish(change(index,{image}),'Photo replaced.')))}
   {picker('Replace phone photo (optional)',e=>choose(e,([mobile])=>publish(change(index,{mobile}),'Phone photo replaced.')))}
   <div className="admin-toolbar">
    <button className="button" disabled={busy||index===0} onClick={()=>move(index,-1)}>Move up</button>
    <button className="button" disabled={busy||index===slides.length-1} onClick={()=>move(index,1)}>Move down</button>
    {slide.mobile&&<button className="button" disabled={busy} onClick={()=>run(()=>publish(change(index,{mobile:''}),'Phone now uses the computer photo.'))}>Remove phone photo</button>}
    <button className="button" disabled={busy||slides.length<2} onClick={()=>confirm('Delete this slide?')&&run(()=>publish(slides.filter((_,i)=>i!==index),'Slide deleted.'))}>Delete</button>
   </div></section>)}
 </>;
}
function StockRow({p,save}){
 const [stock,setStock]=useState(p.stock??'');
 return <tr><td>{p.name}</td><td><input type="number" min="0" step="1" value={stock} onChange={e=>setStock(e.target.value)}/></td><td><button onClick={()=>save(stock===''?null:Number(stock))}>Save</button></td></tr>;
}
function ContentRow({item,save,pick}){
 const [value,setValue]=useState(item.value);
 return <div className="admin-box"><label>{item.label}{item.kind==='image'?<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>pick(e.target.files,([url])=>setValue(url))}/>:<textarea value={value} onChange={e=>setValue(e.target.value)}/>}</label>{item.kind==='image'&&<img className="admin-cover-preview" src={value} alt=""/>}<button className="button button-primary" disabled={value===item.value} onClick={()=>save(value)}>Save</button></div>;
}
