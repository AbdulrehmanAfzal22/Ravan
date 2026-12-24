import {Navigate,Route,Routes} from 'react-router-dom';
import StoreLayout from '../layouts/StoreLayout';
import Home from '../pages/Home';
import Shop from '../pages/Shop';
import Cart from '../pages/Cart';
import Wishlist from '../pages/Wishlist';
import Product from '../pages/Product';
import NotFound from '../pages/NotFound';
import StoreInfo from '../pages/StoreInfo';
import CategoryProducts from '../pages/CategoryProducts';

import AuthReturn from '../pages/AuthReturn';
import MyAccount from '../pages/MyAccount';
import Checkout from '../pages/Checkout';
import Admin from '../admin/Admin';

export default function AppRoutes({location}){
  return <Routes location={location}>
    <Route path="admin" element={<Admin/>}/>
    <Route path="auth/callback" element={<AuthReturn key="callback"/>}/>
    <Route path="auth/reset" element={<AuthReturn key="reset" reset/>}/>
    <Route path="reset-password" element={<Navigate to="/auth/reset" replace/>}/>
    <Route path="login" element={<Navigate to="/account" replace/>}/>
    <Route element={<StoreLayout/>}>
      <Route path="account" element={<MyAccount/>}/>
      <Route index element={<Home/>}/>
      <Route path="shop" element={<Shop/>}/>
      <Route path="search" element={<Shop/>}/>
      <Route path="collections" element={<Navigate to="/#categories" replace/>}/>
      <Route path="collections/:category" element={<CategoryProducts/>}/>
      <Route path="product/:id" element={<Product/>}/>
      <Route path="about" element={<StoreInfo kind="about"/>}/>
      <Route path="contact" element={<StoreInfo kind="contact"/>}/>
      <Route path="faq" element={<StoreInfo kind="faq"/>}/>
      <Route path="size-guide" element={<StoreInfo kind="size-guide"/>}/>
      <Route path="cart" element={<Cart/>}/>
      <Route path="wishlist" element={<Wishlist/>}/>
      <Route path="checkout" element={<Checkout/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Route>
  </Routes>;
}
