import {text} from '../lib/store';
import {Link} from 'react-router-dom';
import BrandLogo from './BrandLogo';

export default function LuxuryFooter(){
  return <footer className="hood-footer">
    <svg className="hood-footer__wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path className="hood-footer__wave-back" d="M0 25C160-10 260 75 440 30S720-5 900 30 1200 75 1440 20V90H0Z"/>
      <path d="M0 48C180 7 280 86 480 45S760 7 960 45 1260 86 1440 43V90H0Z"/>
    </svg>
    <div className="hood-footer__inner">
      <div className="hood-footer__brand"><Link to="/" aria-label="RAV’AN home"><BrandLogo/></Link><p>{text.footer_text}</p></div>
      <nav aria-label="Explore"><h2>Explore</h2><Link to="/#categories">Categories</Link><Link to="/shop?sort=newest">Just Landed</Link><Link to="/shop">Shop all</Link></nav>
      <nav aria-label="Customer care"><h2>Customer care</h2><Link to="/contact">Contact</Link><Link to="/size-guide">Size guide</Link><Link to="/faq">FAQs</Link></nav>
      <nav aria-label="RAV’AN"><h2>RAV’AN</h2><Link to="/about">About us</Link><Link to="/#home-journal">Newsletter</Link></nav>
      <div className="hood-footer__legal"><small>© {new Date().getFullYear()} RAV’AN</small><span>PKR · Pakistan</span></div>
    </div>
    <div className="hood-footer__wordmark-crop" aria-hidden="true">RAV’AN</div>
  </footer>;
}
