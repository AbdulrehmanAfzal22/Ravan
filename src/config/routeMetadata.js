import {CATEGORIES,STORE_COLLECTIONS} from './hoodStore';

const publicRouteMetadata=[
  [/^\/faq(?:s)?$/,'FAQs','Ordering, customisation, delivery and exchanges at RAV’AN.'],
  [/^\/size-guide$/,'Size Guide','How to measure and choose your RAV’AN size.'],
  [/^\/returns$/,'Returns and Exchanges','Support for damaged or incorrect products and customised items.'],
  [/^\/customise$/,'Customise Your Own','Explore abayas from RAV’AN.'],
  [/^\/contact$/,'Contact Us','Contact RAV’AN through WhatsApp and Instagram.'],
  [/^\/$/,'A considered wardrobe','Discover the latest RAV’AN collection.'],
  [/^\/shop$/,'The collection','Explore considered pieces from RAV’AN.'],
  [/^\/search$/,'Search','Search RAV’AN collection.'],
  [/^\/collections(\/|$)/,'Collections','Explore collections from RAV’AN.'],
  [/^\/accessories(\/|$)/,'Accessories','Explore accessories from RAV’AN.'],
  [/^\/product\//,'Product','Discover a considered piece from RAV’AN.'],
  [/^\/about$/,'Our perspective','The point of view behind RAV’AN.'],
  [/^\/register$/,'Create an account','Create your RAV’AN account.'],
  [/^\/reset-password$/,'Choose a new password','Reset your RAV’AN account password.'],
  [/^\/login$/,'Sign in','Access your RAV’AN wardrobe.'],
  [/^\/auth$/,'Sign in','Access your RAV’AN wardrobe.'],
  [/^\/cart$/,'Shopping bag','Review the pieces in your RAV’AN bag.'],
  [/^\/checkout$/,'Checkout','Complete your RAV’AN order.'],
  [/^\/order-confirmation\//,'Order confirmation','Review your RAV’AN order confirmation.'],
  [/^\/orders$/,'Order history','Review your RAV’AN orders.'],
  [/^\/wishlist$/,'Wishlist','Your saved RAV’AN pieces.'],
  [/^\/account$/,'My account','Manage your RAV’AN account.'],
  [/^\/support$/,'Support','Contact RAV’AN customer support.'],
  [/^\/contact-support$/,'Contact Support','Contact RAV’AN customer support.'],
];

const privateRoute=/^\/(login|register|reset-password|auth|cart|checkout|order-confirmation|orders|wishlist|account|support)(\/|$)/;

export function getStoreRouteMetadata(pathname,search=''){
  const collectionSlug=pathname.match(/^\/collections\/([^/]+)\/?$/)?.[1];
  const collection=collectionSlug&&(STORE_COLLECTIONS.find(item=>item.slug===collectionSlug)||CATEGORIES.find(item=>item.slug===collectionSlug));
  if(collection)return {title:collection.name,description:collection.tag};
  const params=new URLSearchParams(search);
  const mode=params.get('mode');
  let route=publicRouteMetadata.find(([pattern])=>pattern.test(pathname));
  if((pathname==='/reset-password'||pathname==='/login'||pathname==='/auth')&&mode==='forgot')route=[null,'Reset your password','Request a password reset for your RAV’AN account.'];
  if((pathname==='/login'||pathname==='/auth')&&mode==='signup')route=[null,'Create an account','Create your RAV’AN account.'];
  return {
    title:route?.[1]||'Page not found',
    description:route?.[2]||'The page may have moved, or the address may be incomplete.',
    noindex:!route||privateRoute.test(pathname),
  };
}