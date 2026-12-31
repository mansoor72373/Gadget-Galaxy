import React from 'react';
import ProductCollectionPage from './components/ProductCollectionPage';

export default function AppleShop() {
  return <ProductCollectionPage title="Apple, thoughtfully chosen." eyebrow="The Apple collection" description="Explore devices designed to work beautifully together, from everyday essentials to your next big upgrade." query={{ brand: ['Apple'] }} />;
}
