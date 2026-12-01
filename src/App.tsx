/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CountdownTimer } from './components/CountdownTimer';
import { HeroSection } from './components/HeroSection';
import { LiveClaimToast } from './components/LiveClaimToast';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SampleBagDrawer } from './components/SampleBagDrawer';
import { SAMPLE_CATALOG, SampleCategory, SampleProduct } from './data/samples';

const MAX_SAMPLES = 2;

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<SampleCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bagItems, setBagItems] = useState<SampleProduct[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<SampleProduct | null>(null);
  const [limitNotice, setLimitNotice] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(23 * 3600 + 58 * 60 + 10);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 23 * 3600 + 59 * 60 + 59));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!limitNotice) return;
    const timeout = window.setTimeout(() => setLimitNotice(''), 4000);
    return () => window.clearTimeout(timeout);
  }, [limitNotice]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SAMPLE_CATALOG.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.notes.some((note) => note.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleClaimToggle = (product: SampleProduct) => {
    const exists = bagItems.some((item) => item.id === product.id);
    if (exists) {
      setIsBagOpen(true);
      return;
    }

    if (bagItems.length >= MAX_SAMPLES) {
      setLimitNotice(
        `Maximum ${MAX_SAMPLES} complimentary samples per household. Remove one item in your Sample Bag to swap.`
      );
      setIsBagOpen(true);
      return;
    }

    setBagItems((prev) => [...prev, product]);
    setIsBagOpen(true);
  };

  const handleRemoveItem = (id: string) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
    setLimitNotice('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#111827]">
      <Navbar
        bagCount={bagItems.length}
        selectedCategory={selectedCategory}
        searchQuery={searchQuery}
        onSelectCategory={setSelectedCategory}
        onSearchChange={setSearchQuery}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <LiveClaimToast />

      <main className="flex-1">
        <HeroSection />

        <CountdownTimer secondsLeft={secondsLeft} />

        <section
          id="samples"
          aria-label="Free Samples Grid"
          className="max-w-[1360px] mx-auto px-4 sm:px-6 pb-16"
        >
          {(selectedCategory !== 'All' || searchQuery.trim() !== '') && (
            <div className="mb-5 flex items-center justify-between gap-3 bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs">
              <span className="text-gray-600">
                Showing <strong className="text-[#111827]">{filteredProducts.length}</strong>{' '}
                {selectedCategory !== 'All' ? `in ${selectedCategory}` : 'matching samples'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="font-bold text-[#DB2777] hover:underline cursor-pointer"
              >
                Show All
              </button>
            </div>
          )}

          {limitNotice && (
            <div
              role="status"
              className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800"
            >
              {limitNotice}
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center space-y-3">
              <p className="text-base font-bold text-[#111827]">
                No free samples match &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl bg-[#DB2777] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#BE185D] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSelected={bagItems.some((item) => item.id === product.id)}
                  onClaimToggle={handleClaimToggle}
                  onInspect={setInspectedProduct}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="font-display text-sm font-extrabold uppercase tracking-tight">
            <span className="text-[#111827]">FREE</span>
            <span className="text-[#DB2777]">SAMPLES</span>
          </div>
          <p className="text-center">
            First-time visitors qualify for up to 2 complimentary products · Free tracked shipping · Zero card required
          </p>
          <span>© 2026 Free Samples</span>
        </div>
      </footer>

      <ProductModal
        product={inspectedProduct}
        isSelected={
          inspectedProduct ? bagItems.some((item) => item.id === inspectedProduct.id) : false
        }
        onClose={() => setInspectedProduct(null)}
        onClaim={handleClaimToggle}
      />

      <SampleBagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        maxItems={MAX_SAMPLES}
        onClose={() => setIsBagOpen(false)}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
