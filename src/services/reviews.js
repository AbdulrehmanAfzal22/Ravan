import {getProduct} from './catalog';

export async function getProductReviews(productId){
  const product=await getProduct(productId);
  return (product?.sample_reviews||[]).map((review,index)=>({
    ...review,id:`${productId}-review-${index}`,product_id:productId,
  }));
}
export async function getAverageRating(productId){
  const reviews=await getProductReviews(productId);
  return reviews.length?reviews.reduce((sum,review)=>sum+review.rating,0)/reviews.length:0;
}
