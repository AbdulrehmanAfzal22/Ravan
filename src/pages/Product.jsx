import BundlePurchasePanel from '../components/product/BundlePurchasePanel';
import {addBundleToCart} from '../services/bundles';
import InquiryPurchasePanel from '../components/product/InquiryPurchasePanel';
import { useState } from "react";
import { useParams, Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { getProduct } from "../services/catalog";
import { addToCart } from "../services/cart";
import { addToWishlist } from "../services/wishlist";
import { useQuery } from "../hooks/useQuery";
import { useAuth } from "../hooks/useAuth";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { Loading, ErrorState, Empty } from "../components/Feedback";
import ProductGallery from "../components/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import VariantSelector from "../components/product/VariantSelector";
import PurchasePanel from "../components/product/PurchasePanel";
import ProductAccordion from "../components/product/ProductAccordion";
import RecommendationCarousel from "../components/product/RecommendationCarousel";
import { imageUrl } from "../lib/supabase";
import { withDefaultProductColours } from "../lib/productColourSetup";
import { productOptions, galleryImages } from "../lib/productOptions";
import "../styles/product-detail.css";

export default function Product() {
  const { id } = useParams();
  const [params]=useSearchParams();
  return <ProductDetail key={`${id}:${params.get('colour')||''}`} id={id} />;
}

function ProductDetail({ id }) {
  const { user } = useAuth();
  const navigate=useNavigate();
  const [searchParams]=useSearchParams();
  const query = useQuery(() => getProduct(id), [id]);
  const [color, setColor] = useState(()=>searchParams.get('colour')||null);
  const [size, setSize] = useState(null);
  const [busy, setBusy] = useState(false);
  const product = query.data;
  const colourSwatches=product?.is_bundle?[]:[];
  const options = productOptions(product?.product_variants, color, '', colourSwatches);
  const selectedVariant = options.variants.find((variant) => variant.size === (size||options.variants[0]?.size));
  const activeColour=product?.is_bundle?'':options.colour;

  usePageMetadata({
    title: product?.name || "Product",
    description: product?.description?.slice(0, 160) || "Discover a considered piece from RAV’AN.",
    image: imageUrl(product?.product_images?.[0]?.path),
    type: "product",
    noindex: !product || product.status !== "published",
  });

  if (query.loading && !query.data) return <Loading label="Opening this piece…" />;
  if (query.error) return <ErrorState error={query.error} retry={query.refresh} />;
  if (!product || product.status !== "published")
    return (
      <Empty
        title="This piece is no longer available"
        text="Browse the rest of the collection instead."
        link="/shop"
        action="View the collection"
      />
    );

  async function handleAddToCart(quantity,buyNow=false) {
    if(product.enquiry_only)return toast.error("Please enquire on WhatsApp to confirm pricing and availability.");
    if (!selectedVariant) return toast.error("Please choose a colour and size.");
    setBusy(true);
    try {
      await addToCart(selectedVariant.id, quantity);
      
      toast.success("Added to your bag.");
      if(buyNow)navigate("/checkout");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleBundle(selections,quantity,buyNow=false){
    setBusy(true);try{await addBundleToCart(product.id,selections,quantity);toast.success('Bundle added to your bag');if(buyNow)navigate('/checkout');}catch(error){toast.error(error.message);}finally{setBusy(false);}
  }
  async function handleWishlist() {
    try {
      await addToWishlist(null, product.id);
      toast.success("Saved to your wishlist.");
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <div className="page product-detail product-detail--editorial">
      <div className="product-detail-grid">
        <ProductGallery key={activeColour} images={galleryImages(product.product_images, activeColour)} />
        <ProductInfo product={product}>
          {product.is_bundle?<BundlePurchasePanel product={product} onAdd={(s,q)=>handleBundle(s,q)} onBuy={(s,q)=>handleBundle(s,q,true)} busy={busy}/>:product.enquiry_only?<InquiryPurchasePanel product={{...product,inquiry_colours:colourSwatches}} colour={activeColour} onColourChange={setColor}/>:<>
          <VariantSelector options={options} allVariants={product.product_variants||[]} colourSwatches={colourSwatches} size={selectedVariant?.size} onColorChange={value=>{setColor(value);setSize(null);}} onSizeChange={setSize}/>
          <PurchasePanel selectedVariant={selectedVariant} onAddToCart={handleAddToCart} onWishlist={handleWishlist} onBuyNow={quantity=>handleAddToCart(quantity,true)} product={product} colour={options.colour} size={selectedVariant?.size} busy={busy}/>
          {!selectedVariant&&<p className="product-selection-note">{options.variants.length?'Choose a size to add this piece to your bag.':'This colour is currently unavailable for online ordering.'}</p>}
          </>}
          <Link className="hood-size-link" to="/size-guide">Size guide ↗</Link>
          <ProductAccordion product={product}/>
          <Link className="product-back-link" to="/shop">Back to the collection</Link>
        </ProductInfo>
      </div>
      
      <RecommendationCarousel productId={product.id} categoryId={product.category_id}/>
    </div>
  );
}
