export default function CollectionNav({categories=[],params,onSelect}){
  const selectedCategory=params.get('category');
  const isBestSellers=params.get('edit')==='best-sellers'&&!selectedCategory;
  const isNew=params.get('sort')==='newest'&&!selectedCategory&&!isBestSellers;
  const allSelected=!selectedCategory&&!isNew&&!isBestSellers;

  return <nav className="shop-collection-nav" aria-label="Browse the collection">
    <span className="shop-collection-nav__label">The edit</span>
    <div className="shop-collection-nav__items">
      <button type="button" className={allSelected?'is-active':''} aria-current={allSelected?'page':undefined} onClick={()=>onSelect('all')}>All</button>
      <button type="button" className={isNew?'is-active':''} aria-current={isNew?'page':undefined} onClick={()=>onSelect('newest')}>Just Landed</button>
      <button type="button" className={isBestSellers?'is-active':''} aria-current={isBestSellers?'page':undefined} onClick={()=>onSelect('best-sellers')}>Best Sellers</button>
      {categories.length>0&&<span className="shop-collection-nav__group">Categories</span>}
      {categories.map(category=><button key={category.id} type="button" className={(selectedCategory===category.id||selectedCategory===category.slug)?'is-active':''} aria-current={(selectedCategory===category.id||selectedCategory===category.slug)?'page':undefined} onClick={()=>onSelect(category.slug||category.id)}>{category.name}</button>)}
    </div>
  </nav>;
}