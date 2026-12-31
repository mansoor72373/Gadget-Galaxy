import React from 'react';
import ProductCollectionPage from './components/ProductCollectionPage';

export default function FeaturedProducts() {
  return <ProductCollectionPage title="The ones worth knowing." eyebrow="Galaxy favorites" description="A short list of standout devices with the reviews and details to back them up." query={{ minRating: 4.5 }} />;
}
