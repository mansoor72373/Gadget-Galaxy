import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFavorites } from '../../hooks/useFavorites';
import { useCart } from '../../hooks/useCart';
import ProductGrid from '../../components/common/product-grid/ProductGrid';
import SearchInput from '../../components/common/form/SearchInput';
import SelectField from '../../components/common/form/SelectField';
import { useProducts } from '../../hooks/useProducts';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const routeSearch = searchParams.get('search') || '';
  const { saveToFavorites } = useFavorites();
  const { saveToCart } = useCart();
  const [search, setSearch] = useState(routeSearch);
  const [priceSort, setPriceSort] = useState('none');
  const [range, setRange] = useState<[number, number]>([0, 1200]);
  const [rating, setRating] = useState(0);
  const [brands, setBrands] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  useEffect(() => { setSearch(routeSearch); }, [routeSearch]);
  const query = useMemo<ProductQuery>(() => ({
    search: search.trim() || undefined,
    brand: brands.length ? brands : undefined,
    minPrice: range[0] || undefined,
    maxPrice: range[1] < 1200 ? range[1] : undefined,
    minRating: rating || undefined,
    inStock: inStockOnly || undefined,
    sort: priceSort === 'none' ? undefined : priceSort === 'lowToHigh' ? 'price-asc' : priceSort === 'highToLow' ? 'price-desc' : 'rating-desc',
  }), [brands, inStockOnly, priceSort, range, rating, search]);
  const { products, isLoading, status, refetch } = useProducts(query);
  const { products: catalogProducts } = useProducts({});
  const availableBrands = useMemo(() => Array.from(new Set(catalogProducts.map((product) => product.brand).filter(Boolean))).sort((left, right) => left.localeCompare(right)), [catalogProducts]);

  const clearFilters = () => { setSearch(''); setPriceSort('none'); setRange([0, 1200]); setRating(0); setBrands([]); setInStockOnly(false); };

  return <main className="flex min-h-screen flex-col gap-5 bg-[#080d18] px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
    <aside className="h-fit w-full rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#151e2f] to-[#0e1523] p-5 text-white shadow-xl shadow-black/10 lg:sticky lg:top-24 lg:w-72">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">The collection</p><h1 className="mb-5 mt-1 text-xl font-bold text-white">Find your device</h1>
      <SearchInput value={search} onChange={setSearch} placeholder="Search phones" className="mb-5" />
      <SelectField label="Sort products" value={priceSort} onChange={setPriceSort} options={[{ value: 'none', label: 'Recommended' }, { value: 'lowToHigh', label: 'Price: low to high' }, { value: 'highToLow', label: 'Price: high to low' }, { value: 'topRated', label: 'Top rated' }]} className="mb-5" />
      <fieldset className="mb-5"><legend className="text-sm font-semibold text-slate-200">Price range</legend>
        <div className="mt-2 flex gap-2"><input aria-label="Minimum price" type="number" min="0" value={range[0]} onChange={(event) => setRange([Number(event.target.value), range[1]])} className="w-1/2 rounded-lg border border-white/10 bg-slate-950/60 p-2 text-sm text-white" /><input aria-label="Maximum price" type="number" min={range[0]} value={range[1]} onChange={(event) => setRange([range[0], Number(event.target.value)])} className="w-1/2 rounded-lg border border-white/10 bg-slate-950/60 p-2 text-sm text-white" /></div>
      </fieldset>
      <label className="mb-5 block text-sm font-semibold text-slate-200">Minimum rating
        <select value={rating} onChange={(event) => setRating(Number(event.target.value))} className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950/60 p-2.5 text-sm font-normal text-white">{[0, 3, 4, 4.5].map((score) => <option key={score} value={score}>{score ? `${score}+ stars` : 'Any rating'}</option>)}</select>
      </label>
      <fieldset className="mb-5"><legend className="text-sm font-semibold text-slate-200">Brand</legend>{availableBrands.length ? availableBrands.map((brand) => <label key={brand} className="mt-3 flex items-center gap-2 text-sm text-slate-300"><input type="checkbox" checked={brands.includes(brand)} onChange={(event) => setBrands((current) => event.target.checked ? [...current, brand] : current.filter((item) => item !== brand))} className="accent-cyan-300" />{brand}</label>) : <p className="mt-2 text-xs text-slate-500">Brands will appear as products are added.</p>}</fieldset>
      <label className="mb-5 flex items-center gap-2 text-sm text-slate-300"><input type="checkbox" checked={inStockOnly} onChange={(event) => setInStockOnly(event.target.checked)} className="accent-cyan-300" />In-stock only</label>
      <button type="button" onClick={clearFilters} className="w-full rounded-xl border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/30 hover:bg-white/[0.04]">Clear filters</button>
    </aside>
    <section className="min-w-0 flex-1 p-1 sm:p-4"><div className="relative mb-6 overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-gradient-to-br from-[#172a42] via-[#111b2b] to-[#0d1422] px-5 py-7 text-white sm:px-8 sm:py-9"><div aria-hidden="true" className="absolute -right-16 -top-28 h-64 w-64 rounded-full border border-cyan-200/10"/><div aria-hidden="true" className="absolute -right-4 -top-16 h-44 w-44 rounded-full border border-cyan-200/[0.06]"/><p className="relative text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">Devices for everyday life</p><h2 className="relative mt-2 text-2xl font-bold sm:text-3xl">Find your next favorite.</h2><p className="relative mt-2 max-w-lg text-sm leading-6 text-slate-400">Thoughtfully selected phones, with the details you need to choose yours.</p></div><div className="mb-5 flex items-end justify-between text-white"><div><h3 className="text-lg font-bold">Shop smartphones</h3><p className="mt-1 text-xs text-slate-500">{products.length} {products.length === 1 ? 'product' : 'products'} match your search</p></div>{Boolean(search || brands.length || rating || inStockOnly || priceSort !== 'none') && <button type="button" onClick={clearFilters} className="rounded-full border border-cyan-200/20 px-3 py-1.5 text-xs font-semibold text-cyan-100 hover:bg-cyan-200/5">Clear filters</button>}</div>
      {isLoading && products.length === 0 ? <p role="status" className="rounded-lg bg-gray-800 p-8 text-center text-white">Loading products...</p> : status === 'failed' && products.length === 0 ? <div role="alert" className="rounded-2xl border border-rose-300/20 bg-rose-300/[0.06] p-6 text-sm text-rose-100"><p>We couldn’t load the catalog. Check your connection and try again.</p><button type="button" onClick={() => void refetch()} className="mt-4 rounded-lg border border-rose-200/30 px-4 py-2 font-semibold hover:bg-rose-200/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200">Try again</button></div> : <ProductGrid products={products} emptyMessage="No products match these filters." onAddToCart={saveToCart} onAddToFavorites={saveToFavorites} />}
    </section>
  </main>;
}
