import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, Download, X } from 'lucide-react';
import { ProductAsset } from '../data/catalog';
import { AssetImage } from './AssetImage';

interface ProductDetailModalProps {
  product: ProductAsset | null;
  onClose: () => void;
}

export function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const images = product
    ? product.gallery.length > 0
      ? product.gallery
      : [product.imageUrl]
    : [];

  useEffect(() => {
    setActiveImageIndex(0);
    setCopiedLink(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveImageIndex((prev) => (prev + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, images.length, onClose]);

  if (!product) return null;

  const currentSrc = images[activeImageIndex] || product.imageUrl;
  const primaryStoreUrl =
    product.stores.fab || product.stores.unity || product.stores.gumroad || '';
  const secondaryStores = [
    product.stores.unity
      ? { key: 'unity', label: 'Unity Asset Store', url: product.stores.unity }
      : null,
    product.stores.gumroad
      ? { key: 'gumroad', label: 'Gumroad Direct', url: product.stores.gumroad }
      : null,
  ].filter((item): item is { key: string; label: string; url: string } => Boolean(item));

  const handleCopyLink = (url: string) => {
    if (!url) return;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl bg-[#11161F] text-[#F1F5F9] border border-[#1E293B] rounded-xl font-orbital2-body"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Sticky Header */}
        <div className="sticky top-0 z-10 px-6 py-4 flex items-center justify-between gap-4 border-b border-[#1E293B] bg-[#11161F]/95 backdrop-blur-xs">
          <div className="flex flex-wrap items-center gap-2 text-xs font-orbital2-mono">
            <span className="text-[#38C6FF]">
              {product.index} · {product.category}
            </span>
            <span aria-hidden="true" className="text-[#94A3B8]">
              ·
            </span>
            <span className="text-[#94A3B8]">{product.engines.join(' / ')}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="p-2 text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#1E293B] rounded-md transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Interactive Gallery + Included Highlights */}
          <div className="lg:col-span-7 p-6 lg:border-r border-[#1E293B]">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#090C11] border border-[#1E293B] group">
              <AssetImage
                src={currentSrc}
                alt={`${product.title} preview ${activeImageIndex + 1}`}
                title={product.title}
                loading="eager"
                className="w-full h-full object-cover"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-md bg-[#090C11]/85 border border-[#1E293B] text-[#F1F5F9] hover:border-[#04B7FC] hover:text-[#38C6FF] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveImageIndex((prev) => (prev + 1) % images.length)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-md bg-[#090C11]/85 border border-[#1E293B] text-[#F1F5F9] hover:border-[#04B7FC] hover:text-[#38C6FF] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <div className="absolute right-3 bottom-3 px-2.5 py-1 rounded bg-[#090C11]/85 border border-[#1E293B] font-orbital2-mono text-[11px] text-[#F1F5F9]">
                    {String(activeImageIndex + 1).padStart(2, '0')} /{' '}
                    {String(images.length).padStart(2, '0')}
                  </div>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-4 sm:grid-cols-6 gap-2">
                {images.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`relative aspect-[16/9] rounded-md overflow-hidden border transition-all cursor-pointer ${
                      idx === activeImageIndex
                        ? 'border-[#04B7FC] ring-1 ring-[#04B7FC]'
                        : 'border-[#1E293B] opacity-65 hover:opacity-100 hover:border-[#94A3B8]'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6">
              <h3 className="font-orbital2-display text-sm font-semibold text-[#F1F5F9] mb-3">
                Included Highlights
              </h3>
              <ul className="space-y-2 text-sm leading-relaxed text-[#94A3B8]">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 shrink-0 bg-[#04B7FC]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Specs & Dynamic Storefront Actions */}
          <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-orbital2-mono text-[#38C6FF]">{product.licenseNote}</p>

              <h2
                id="product-modal-title"
                className="mt-2 font-orbital2-display text-2xl font-bold leading-tight text-[#F1F5F9]"
              >
                {product.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{product.description}</p>

              {/* Structured Technical Specs */}
              <dl className="mt-6 border-t border-b border-[#1E293B] divide-y divide-[#1E293B]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex items-center justify-between gap-4 text-xs"
                  >
                    <dt className="text-[#94A3B8]">{spec.label}</dt>
                    <dd className="font-orbital2-mono font-medium text-right text-[#F1F5F9]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Dynamic External Storefront Redirect Actions */}
            <div className="space-y-2.5">
              <p className="text-xs text-[#94A3B8]">
                Available storefronts for this asset pack
              </p>

              {product.stores.fab && (
                <a
                  href={product.stores.fab}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-4 py-3 text-sm font-orbital2-display font-semibold tracking-wide bg-[#04B7FC] text-[#07111D] hover:bg-[#38C8FF] rounded-md inline-flex items-center justify-between transition-colors"
                >
                  <span>View on Fab (Epic Games)</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              )}

              {secondaryStores.length > 0 && (
                <div
                  className={`grid gap-2.5 ${
                    secondaryStores.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {secondaryStores.map((store) => (
                    <a
                      key={store.key}
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2.5 text-xs font-medium bg-[#090C11] text-[#F1F5F9] border border-[#1E293B] hover:border-[#04B7FC] rounded-md inline-flex items-center justify-between transition-colors"
                    >
                      <span>{store.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#38C6FF] shrink-0" />
                    </a>
                  ))}
                </div>
              )}

              {product.stores.freeSample && (
                <a
                  href={product.stores.freeSample}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-3.5 py-2.5 text-xs font-orbital2-mono font-medium bg-[#090C11] text-[#38C6FF] border border-[#04B7FC]/40 hover:border-[#04B7FC] hover:bg-[#04B7FC]/10 rounded-md inline-flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Free Sample (Gumroad)</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}

              {primaryStoreUrl && (
                <button
                  type="button"
                  onClick={() => handleCopyLink(primaryStoreUrl)}
                  className="w-full pt-2 text-xs inline-flex items-center justify-center gap-1.5 text-[#94A3B8] hover:text-[#F1F5F9] transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#04B7FC]" />
                      <span>Storefront link copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy direct storefront URL</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
