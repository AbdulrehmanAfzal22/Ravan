import {Link,useParams} from 'react-router-dom';
import {useQuery} from '../hooks/useQuery';
import {getActiveCategories,getProducts} from '../services/catalog';
import {STORE_COLLECTIONS} from '../config/hoodStore';
import {findCategoryByRoute,matchesCollectionProduct} from '../lib/categoryMatching';
import {ErrorState,Empty} from '../components/Feedback';
import LuxuryProductGrid from '../components/shop/LuxuryProductGrid';

function loadCollectionData(){
  return Promise.all([getActiveCategories(),getProducts()]);
}

export default function CategoryProducts(){
  const {category:routeCategory=''}=useParams();
  const query=useQuery(loadCollectionData);
  const [categories,products]=query.data||[[],[]];
  const collection=STORE_COLLECTIONS.find(item=>item.slug===routeCategory)||
    findCategoryByRoute(categories,routeCategory);

  if(query.error)return <ErrorState error={query.error} retry={query.refresh}/>;
  if(query.loading&&!query.data)return <section className="page shop-experience"><LuxuryProductGrid loading/></section>;
  if(!collection)return <Empty title="Collection not found" link="/#categories" action="Browse collections"/>;

  const collectionProducts=products.filter(product=>matchesCollectionProduct(product,collection));
  return <section className="page shop-experience ravan-collection">
    <Link className="ravan-collection__back" to="/#categories">All collections</Link>
    <header className="shop-header ravan-collection__heading">
      <h1>{collection.name}</h1>
      <p className="shop-header__description">{collection.tag}</p>
      {collectionProducts.length>0&&<p className="ravan-collection__count">{collectionProducts.length} {collectionProducts.length===1?'piece':'pieces'}</p>}
    </header>
    <LuxuryProductGrid
      products={collectionProducts}
      emptyTitle="Coming soon"
      emptyDescription="Products will appear here when the collection launches."
    />
  </section>;
}
