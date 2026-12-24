import {useQuery} from '../hooks/useQuery';
import {getProductReviews} from '../services/reviews';
import RatingSummary from './RatingSummary';

export default function Reviews({productId}){
  const query=useQuery(()=>getProductReviews(productId),[productId]);
  const reviews=query.data||[];
  if(!reviews.length)return null;
  return <section className="reviews" aria-labelledby="product-reviews-title">
    <h2 id="product-reviews-title">Demo reviews</h2>
    <p>Illustrative feedback for this storefront preview.</p>
    <RatingSummary reviews={reviews}/>
    <div className="hood-review-grid">{reviews.map(review=><article key={review.id}><p>{review.rating} / 5</p><blockquote>{review.comment}</blockquote></article>)}</div>
  </section>;
}
