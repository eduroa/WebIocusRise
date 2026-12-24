import { useMemo, useState } from 'react';
import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import {
  ASSET_CATEGORIES,
  AssetCategory,
  ENGINE_FILTERS,
  EngineFilter,
  OFFICIAL_STORES,
  PRODUCTS,
  ProductAsset,
  STUDIO_ARTISTS,
} from '../data/catalog';
import { AssetImage } from './AssetImage';
import { BrandLogo } from './BrandLogo';

interface OrbitalFoundryAltConceptProps {
  onSelectProduct: (product: ProductAsset) => void;
}

export function OrbitalFoundryAltConcept({ onSelectProduct }: OrbitalFoundryAltConceptProps) {
  const [activeCategory, setActiveCategory] = useState<AssetCategory>('All');
  const [activeEngine, setActiveEngine] = useState<EngineFilter>('All');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesEng = activeEngine === 'All' || item.engines.includes(activeEngine);
      return matchesCat && matchesEng;
    });
  }, [activeCategory, activeEngine]);

  const featured = PRODUCTS[0];

  return (
    <div className="min-h-screen bg-[#090C11] text-[#F1F5F9] font-orbital2-body">
      {/* Top Bar Contract: 3 zones (Logo — Links — Button "Explore on Fab") */}
      <header className="sticky top-0 z-30 bg-[#090C11]/95 backdrop-blur-sm border-b border-[#1E293B]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#orbital2-top"
            aria-label="iOcus Rise Home"
            className="inline-flex items-center whitespace-nowrap shrink-0"
          >
            <BrandLogo heightClass="h-7" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
          >
            <a
              href="#orbital2-catalog"
              className="hover:text-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
            >
              Catalog
            </a>
            <a
              href="#orbital2-stores"
              className="hover:text-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
            >
              Stores
            </a>
            <a
              href="#orbital2-artists"
              className="hover:text-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
            >
              Artists
            </a>
          </nav>

          <a
            href={OFFICIAL_STORES.fab.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-orbital2-display font-semibold tracking-wide bg-[#04B7FC] text-[#07111D] rounded-md hover:bg-[#38C8FF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore on Fab</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      <main>
        {/* Hero Split (items-stretch) */}
        <section
          id="orbital2-top"
          className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-10 lg:pt-14 pb-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#11161F] border border-[#1E293B] rounded-xl p-7 lg:p-9">
              <div className="space-y-5">
                <p className="font-orbital2-mono text-xs text-[#38C6FF] tracking-wide">
                  Hard-Surface 3D Assets · Unreal Engine 4-5 &amp; Unity
                </p>
                <h1 className="font-orbital2-display text-3xl sm:text-4xl lg:text-[2.9rem] font-bold leading-[1.06] tracking-tight text-[#F1F5F9]">
                  Engineered sci-fi environments built for real-time production.
                </h1>
                <p className="text-[15px] leading-relaxed text-[#94A3B8] max-w-md">
                  Modular 4K PBR door systems, industrial prop assemblies, seamless material
                  libraries, DBuffer decals, and calibrated HDR studio lighting crafted by iOcus
                  Rise. Direct licensing through Fab, Unity Asset Store, and Gumroad.
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-[#1E293B] space-y-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#orbital2-catalog"
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-orbital2-display font-semibold tracking-wide bg-[#04B7FC] text-[#07111D] rounded-md hover:bg-[#38C8FF] transition-colors whitespace-nowrap shrink-0"
                  >
                    Browse Asset Packs
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(featured)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#F1F5F9] border border-[#1E293B] rounded-md hover:border-[#04B7FC] hover:bg-[#161E2C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inspect Flagship Pack</span>
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] font-orbital2-mono">
                  <span>Official Stores:</span>
                  <a
                    href={OFFICIAL_STORES.fab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F1F5F9] hover:text-[#38C6FF] transition-colors"
                  >
                    Fab
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={OFFICIAL_STORES.unity.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F1F5F9] hover:text-[#38C6FF] transition-colors"
                  >
                    Unity
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={OFFICIAL_STORES.gumroad.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F1F5F9] hover:text-[#38C6FF] transition-colors"
                  >
                    Gumroad
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[320px] sm:min-h-[380px] relative overflow-hidden rounded-xl border border-[#1E293B] bg-[#11161F] group">
              <AssetImage
                src={featured.imageUrl}
                alt={`${featured.title} real-time sci-fi bulkhead render`}
                title={featured.title}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#090C11] via-[#090C11]/85 to-transparent pt-12 px-6 pb-6 lg:px-8 lg:pb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-orbital2-mono text-[#38C6FF]">
                    Featured Release · {featured.formatLine}
                  </p>
                  <p className="font-orbital2-display text-xl font-semibold text-[#F1F5F9] mt-1">
                    {featured.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProduct(featured)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-orbital2-display font-semibold tracking-wide bg-[#F1F5F9] text-[#07111D] rounded-md hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Specs &amp; Gallery</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Full-width Studio Proof Strip below Hero Split */}
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#1E293B] border border-[#1E293B] rounded-xl overflow-hidden">
            {[
              {
                value: `${PRODUCTS.length} Packs`,
                label: 'Production Library',
                detail: '3D props, PBR materials, decals & UI',
              },
              {
                value: '2K / 4K',
                label: 'Calibrated PBR & HDR',
                detail: 'Metallic/roughness & 32-bit studio HDRI',
              },
              {
                value: 'UE4-5 / Unity',
                label: 'Multi-Engine Ready',
                detail: 'Native projects, prefabs & FBX source',
              },
              {
                value: '3 Stores',
                label: 'Direct Fulfillment',
                detail: 'Fab, Unity Asset Store & Gumroad',
              },
            ].map((metric) => (
              <div key={metric.label} className="bg-[#11161F] px-6 py-5">
                <div className="font-orbital2-display text-2xl font-semibold tracking-tight text-[#F1F5F9]">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-[#F1F5F9]/90 mt-1">{metric.label}</div>
                <div className="text-xs text-[#94A3B8] mt-0.5">{metric.detail}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 01. Production Catalog Section */}
        <section
          id="orbital2-catalog"
          className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 border-t border-[#1E293B]"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div>
              <p className="font-orbital2-mono text-xs text-[#38C6FF] mb-2">
                01. Production Catalog
              </p>
              <h2 className="font-orbital2-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F5F9]">
                Asset packs ready for integration
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1 p-1 bg-[#11161F] border border-[#1E293B] rounded-lg overflow-x-auto max-w-full">
                {ASSET_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeCategory === category
                        ? 'bg-[#04B7FC] text-[#07111D] font-semibold'
                        : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1 p-1 bg-[#11161F] border border-[#1E293B] rounded-lg">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#94A3B8] ml-2 mr-1 shrink-0" />
                {ENGINE_FILTERS.map((engine) => (
                  <button
                    key={engine}
                    type="button"
                    onClick={() => setActiveEngine(engine)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeEngine === engine
                        ? 'bg-[#1E293B] text-[#F1F5F9]'
                        : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                    }`}
                  >
                    {engine === 'Unreal Engine 4-5' ? 'UE' : engine}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-[#11161F] border border-[#1E293B] rounded-xl p-12 text-center">
              <p className="text-base font-medium text-[#F1F5F9]">
                No packs match that engine and category combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setActiveEngine('All');
                }}
                className="mt-4 px-4 py-2 text-xs font-orbital2-display font-semibold bg-[#04B7FC] text-[#07111D] rounded-md hover:bg-[#38C8FF] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#11161F] border border-[#1E293B] rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#04B7FC]/50"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`Inspect ${product.title}`}
                    className="relative aspect-square w-full overflow-hidden bg-[#090C11] text-left cursor-pointer"
                  >
                    <AssetImage
                      src={product.thumbUrl}
                      alt={product.title}
                      title={product.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-orbital2-mono text-[#94A3B8]">
                        <span>
                          {product.index} · {product.category}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="mt-2 block text-left font-orbital2-display text-lg font-semibold text-[#F1F5F9] group-hover:text-[#38C6FF] transition-colors cursor-pointer"
                      >
                        {product.title}
                      </button>

                      <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed line-clamp-2">
                        {product.summary}
                      </p>

                      <p className="mt-3 text-xs font-orbital2-mono text-[#94A3B8]/80">
                        {product.formatLine}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-y-2 gap-x-3">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-xs font-medium text-[#F1F5F9] hover:text-[#38C6FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Specs &amp; Gallery
                      </button>

                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium">
                        {product.stores.freeSample && (
                          <a
                            href={product.stores.freeSample}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2 py-0.5 text-[11px] font-orbital2-mono text-[#38C6FF] border border-[#1E293B] hover:border-[#04B7FC] hover:bg-[#090C11] rounded transition-colors whitespace-nowrap shrink-0"
                          >
                            Free Sample
                          </a>
                        )}
                        {product.stores.fab && (
                          <a
                            href={product.stores.fab}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#04B7FC] hover:text-[#38C8FF] transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>Fab</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {product.stores.unity && (
                          <a
                            href={product.stores.unity}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#94A3B8] hover:text-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
                          >
                            Unity
                          </a>
                        )}
                        {product.stores.gumroad && (
                          <a
                            href={product.stores.gumroad}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#94A3B8] hover:text-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
                          >
                            Gumroad
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 02. Official Storefronts Section */}
        <section
          id="orbital2-stores"
          className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 border-t border-[#1E293B]"
        >
          <div className="mb-8">
            <p className="font-orbital2-mono text-xs text-[#38C6FF] mb-2">
              02. Official Storefronts
            </p>
            <h2 className="font-orbital2-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F5F9]">
              Acquire iOcus Rise packs on your preferred marketplace
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {Object.entries(OFFICIAL_STORES).map(([key, store]) => (
              <a
                key={key}
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#11161F] border border-[#1E293B] hover:border-[#04B7FC] rounded-xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-orbital2-display text-lg font-semibold text-[#F1F5F9]">
                      {store.fullName}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#38C6FF] transition-colors shrink-0" />
                  </div>
                  <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{store.summary}</p>
                </div>
                <span className="mt-6 inline-block text-xs font-orbital2-mono text-[#38C6FF]">
                  Open {store.name} Storefront
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* 03. Studio Artists Section */}
        <section
          id="orbital2-artists"
          className="max-w-[1280px] mx-auto px-6 lg:px-10 py-14 border-t border-[#1E293B]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="font-orbital2-mono text-xs text-[#38C6FF] mb-2">
                03. Studio Artists
              </p>
              <h2 className="font-orbital2-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F5F9]">
                Crafted by production 3D &amp; technical artists
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                iOcus Rise is led by Eduardo Roa and Arquimedes Gonzalez—combining hard-surface
                environment art, calibrated PBR material workflows, and technical game-ready design
                for independent developers and studios worldwide.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {STUDIO_ARTISTS.map((artist) => (
                <a
                  key={artist.id}
                  href={artist.artstationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#11161F] border border-[#1E293B] hover:border-[#04B7FC] rounded-xl p-6 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-orbital2-mono text-xs text-[#38C6FF]">
                          {artist.role}
                        </p>
                        <h3 className="mt-1.5 font-orbital2-display text-xl font-semibold text-[#F1F5F9] group-hover:text-[#38C6FF] transition-colors">
                          {artist.name}
                        </h3>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#38C6FF] transition-colors shrink-0 mt-1" />
                    </div>

                    <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">{artist.bio}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1E293B] flex items-center justify-between gap-3">
                    <span className="font-orbital2-mono text-xs text-[#94A3B8] truncate">
                      {artist.specialties}
                    </span>
                    <span className="font-orbital2-mono text-xs text-[#04B7FC] group-hover:text-[#38C8FF] whitespace-nowrap shrink-0">
                      ArtStation
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-[1280px] mx-auto px-6 lg:px-10 pt-10 pb-14 border-t border-[#1E293B]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <BrandLogo heightClass="h-6" />
            <p className="text-xs text-[#94A3B8] mt-2">
              Independent 3D Environment &amp; Material Studio · Unreal Engine 4-5 &amp; Unity.
            </p>
          </div>
          <span className="text-xs text-[#94A3B8]">
            © {new Date().getFullYear()} iOcus Rise
          </span>
        </div>
      </footer>
    </div>
  );
}
