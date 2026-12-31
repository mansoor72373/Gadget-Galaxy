import React, { Suspense, lazy } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from '../layouts/Header';
import { Footer } from '../layouts/Footer';

const HomePage = lazy(() => import('../pages/HomePage'));
const Shop = lazy(() => import('../features/products/Shop'));
const Favorites = lazy(() => import('../features/favorites/Favorites'));
const Cart = lazy(() => import('../features/cart/Cart'));
const Login = lazy(() => import('../features/auth/Login'));
const SignUp = lazy(() => import('../features/auth/Signup'));
const AppleShop = lazy(() => import('../features/products/AppleShop'));
const SamsungShop = lazy(() => import('../features/products/SamsungShop'));
const FeaturedProducts = lazy(() => import('../features/products/FeaturedProducts'));
const ManagementPage = lazy(() => import('../features/management/ManagementPage'));
const AcceptManagerInvite = lazy(() => import('../features/auth/AcceptManagerInvite'));
const Account = lazy(() => import('../features/account/Account'));

function AppRoutes() {
  const location = useLocation();
  const isManagementRoute = location.pathname.startsWith('/manage');
  return (
    <>
      {!isManagementRoute && <Header />}
      <Suspense fallback={<main className="min-h-[70vh] bg-[#080d18] p-12 text-center text-sm font-medium text-slate-300">Getting the good stuff ready...</main>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/accept-invite" element={<AcceptManagerInvite />} />
          <Route path="/manage/*" element={<ManagementPage />} />
          <Route path="/shops/apple" element={<AppleShop />} />
          <Route path="/shops/samsung" element={<SamsungShop />} />
          <Route path="/shops/featured" element={<FeaturedProducts />} />
          <Route path="/components/shop" element={<Navigate to="/shop" replace />} />
          <Route path="/components/favorites" element={<Navigate to="/favorites" replace />} />
          <Route path="/components/cart" element={<Navigate to="/cart" replace />} />
          <Route path="/components/login" element={<Navigate to="/login" replace />} />
          <Route path="/components/signup" element={<Navigate to="/signup" replace />} />
          <Route path="/shops/apple-shop" element={<Navigate to="/shops/apple" replace />} />
          <Route path="/shops/samsung-shop" element={<Navigate to="/shops/samsung" replace />} />
          <Route path="/shops/featured-products" element={<Navigate to="/shops/featured" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      {!isManagementRoute && <Footer />}
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}

export default App;
