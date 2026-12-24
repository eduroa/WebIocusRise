import { useState } from 'react';
import { OrbitalFoundryAltConcept } from './components/OrbitalFoundryAltConcept';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProductAsset } from './data/catalog';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<ProductAsset | null>(null);

  return (
    <>
      <OrbitalFoundryAltConcept onSelectProduct={setSelectedProduct} />
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
