import {Link} from 'react-router-dom';
import {text} from '../lib/store';
const titles={about:'About RAV’AN',contact:'Contact',faq:'Frequently asked questions','size-guide':'Size guide'};
export default function StoreInfo({kind}){
 return <section className="page hood-info"><h1>{titles[kind]}</h1><p className="lead" style={{whiteSpace:'pre-line'}}>{text[kind.replace('-','_')]}</p><Link className="button outline" to="/shop">Browse the collection</Link></section>;
}
