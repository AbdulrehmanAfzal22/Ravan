export const STORE_NAME='RAV’AN';
export const ABAYA_CATEGORIES=[
  {slug:'black-abayas',name:'Black Abayas',tag:'Black abayas with clean lines and contrast trims.'},
  {slug:'colour-abayas',name:'Colour Abayas',tag:'Abayas in soft pastels and deeper shades.'},
  {slug:'embroidered-abayas',name:'Embroidered Abayas',tag:'Abayas with decorative stitching and detailed accents.'},
];
const OTHER_CATEGORIES=[
  {slug:'hijabs',name:'Hijabs',tag:'Everyday and occasion hijabs.'},
  {slug:'jewellery',name:'Jewellery',tag:'Finishing touches for your wardrobe.'},
  {slug:'co-ord-sets',name:'Co-ord Sets',tag:'Coordinated separates.'},
];
export const CATEGORIES=[...ABAYA_CATEGORIES,...OTHER_CATEGORIES];
export const STORE_COLLECTIONS=[
  {slug:'abayas',name:'Abayas',tag:'Classic, coloured and embroidered styles.',categorySlugs:ABAYA_CATEGORIES.map(category=>category.slug)},
  ...OTHER_CATEGORIES,
];
export const ABOUT_TEXT='Explore the RAV’AN wardrobe across abayas, hijabs, jewellery and co-ord sets.';
export const WHATSAPP_NUMBER='';
export const INSTAGRAM_URL='';
export const CUSTOMISE_TEXT='';
export const FAQS=[];
export const whatsappLink=()=>'/contact';
export const orderHelpLink=whatsappLink;
export const customisationMessage=()=>'';
