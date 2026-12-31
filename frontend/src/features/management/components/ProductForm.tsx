import React, { useState } from 'react';
import type { Category, ManagedProduct, ProductInput } from '../../../store/api/management-api';

interface Props {
  categories: Category[];
  product?: ManagedProduct;
  busy: boolean;
  onSave: (input: ProductInput, id?: number) => Promise<void>;
  onCancel: () => void;
}

const field = 'mt-1 w-full rounded-xl border border-white/10 bg-slate-950/70 px-3 py-2.5 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300';
const MAX_IMAGE_BYTES = 2 * 1024 * 1024;

export default function ProductForm({ categories, product, busy, onSave, onCancel }: Props) {
  const existingImages = product?.images?.length ? product.images : product?.image ? [product.image] : [];
  const [form, setForm] = useState({ name: product?.name ?? '', description: product?.description ?? '', price: String(product?.price ?? ''), stockQuantity: String(product?.stockQuantity ?? 0), brand: product?.brand ?? '', featured: product?.featured ?? false });
  const [urls, setUrls] = useState(existingImages.filter((image) => !image.startsWith('data:')).join('\n'));
  const [localImages, setLocalImages] = useState<string[]>(existingImages.filter((image) => image.startsWith('data:')));
  const [error, setError] = useState('');
  const set = (key: keyof typeof form, value: string | boolean) => setForm((current) => ({ ...current, [key]: value }));
  const onFiles = async (files: FileList | null) => {
    if (!files) return;
    setError('');
    const selected = Array.from(files);
    if (selected.some((file) => !file.type.startsWith('image/'))) return setError('Choose image files only.');
    if (selected.some((file) => file.size > MAX_IMAGE_BYTES)) return setError('Each image must be 2 MB or smaller.');
    const read = (file: File) => new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Could not read image.'));
      reader.onerror = () => reject(new Error('Could not read image.'));
      reader.readAsDataURL(file);
    });
    try {
      const images = await Promise.all(selected.map(read));
      setLocalImages((current) => [...current, ...images]);
    }
    catch { setError('One or more images could not be read.'); }
  };
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const remoteImages = urls.split(/\n|,/).map((url) => url.trim()).filter(Boolean);
    if (!form.brand) return setError('Select a brand.');
    if (!remoteImages.length && !localImages.length) return setError('Add at least one image URL or upload an image.');
    if (remoteImages.some((url) => !/^https?:\/\//i.test(url) && !url.startsWith('/'))) return setError('Use an http(s) URL or a local path beginning with /.');
    const images = [...remoteImages, ...localImages];
    await onSave({ name: form.name.trim(), description: form.description.trim(), price: Number(form.price), stockQuantity: Number(form.stockQuantity), brand: form.brand, image: images[0], images, categoryId: null, featured: form.featured, rating: product?.rating ?? 0, reviews: product?.reviews ?? 0 }, product?.id);
  };

  return <form onSubmit={submit} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5"><h2 className="text-lg font-bold">{product ? 'Edit product' : 'Add product'}</h2>
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      <label className="text-xs font-semibold text-slate-300">Product name<input required minLength={2} maxLength={180} value={form.name} onChange={(event) => set('name', event.target.value)} className={field} /></label>
      <label className="text-xs font-semibold text-slate-300">Brand<select required value={form.brand} onChange={(event) => set('brand', event.target.value)} className={field}><option value="">Select a brand</option>{categories.map((brand) => <option key={brand.id} value={brand.name}>{brand.name}</option>)}</select></label>
      <label className="text-xs font-semibold text-slate-300">Price<input required type="number" min="0" step="0.01" value={form.price} onChange={(event) => set('price', event.target.value)} className={field} /></label>
      <label className="text-xs font-semibold text-slate-300">Stock quantity<input required type="number" min="0" step="1" value={form.stockQuantity} onChange={(event) => set('stockQuantity', event.target.value)} className={field} /></label>
      <label className="text-xs font-semibold text-slate-300 sm:col-span-2">Image URLs <span className="font-normal text-slate-500">(one per line or comma separated)</span><textarea rows={3} value={urls} onChange={(event) => setUrls(event.target.value)} className={field} placeholder="https://example.com/product.jpg" /></label>
      <label className="text-xs font-semibold text-slate-300 sm:col-span-2">Upload images from your device<input type="file" accept="image/*" multiple onChange={(event) => void onFiles(event.target.files)} className={`${field} file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-300 file:px-3 file:py-2 file:font-semibold file:text-slate-950`} /><span className="mt-1 block text-[11px] text-slate-500">Multiple images supported; each file up to 2 MB.</span></label>
      {(localImages.length > 0 || urls.trim()) && <div className="flex flex-wrap gap-2 sm:col-span-2" aria-label="Image previews">{[...urls.split(/\n|,/).map((url) => url.trim()).filter(Boolean), ...localImages].map((src, index) => <img key={`${index}-${src.slice(0, 24)}`} src={src} alt={`Product image ${index + 1} preview`} className="h-16 w-16 rounded-lg border border-white/10 object-cover" />)}</div>}
      <label className="flex items-center gap-2 self-end pb-3 text-sm text-slate-300"><input type="checkbox" checked={form.featured} onChange={(event) => set('featured', event.target.checked)} className="accent-cyan-300" />Feature on storefront</label>
      <label className="text-xs font-semibold text-slate-300 sm:col-span-2">Description<textarea required rows={3} value={form.description} onChange={(event) => set('description', event.target.value)} className={field} /></label>
    </div>
    {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
    <div className="mt-4 flex flex-wrap gap-2"><button type="submit" disabled={busy} className="rounded-xl bg-cyan-300 px-5 py-2.5 text-sm font-bold text-slate-950 disabled:opacity-60">{busy ? 'Saving…' : product ? 'Save changes' : 'Create product'}</button><button type="button" onClick={onCancel} className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200">Cancel</button></div>
  </form>;
}
