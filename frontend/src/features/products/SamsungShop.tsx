import React from 'react';
import ProductCollectionPage from './components/ProductCollectionPage';

export default function SamsungShop() {
  return <ProductCollectionPage title="Samsung, made for what’s next." eyebrow="The Samsung collection" description="Find a bold new screen, a smarter everyday companion, and the Galaxy gear that keeps your world moving." query={{ brand: ['Samsung'] }} />;
}
