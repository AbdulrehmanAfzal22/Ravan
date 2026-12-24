import {Star} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useQuery} from '../hooks/useQuery';
import {getProducts} from '../services/catalog';
import {getProductReviews} from '../services/reviews';

async function getFeaturedReviews(){
  const products=await getProducts();
  const reviews=await Promise.all(products.map(product=>getProductReviews(product.id)));
  return reviews.flat().slice(0,6);
}
export default function CustomerReviews(){
  const {data:reviews=[]}=useQuery(getFeaturedReviews);
  if(!reviews?.length)return null;
  return <section className="hood-section hood-home-reviews">
    <div className="hood-section__heading"><h2>Demo <em>Reviews.</em></h2></div>
    <p className="hood-review-disclosure">Illustrative feedback for this storefront preview.</p>
    <div className="hood-review-grid">{reviews.map(review=><article key={review.id}>
      <div aria-label={`${review.rating} out of 5 stars`}>{Array.from({length:5},(_,index)=><Star key={index} size={15} fill={index<review.rating?'currentColor':'none'} aria-hidden="true"/>)}</div>
      <blockquote>{review.comment}</blockquote><Link to={`/product/${review.product_id}`}>View product ↗</Link>
    </article>)}</div>
  </section>;
}
