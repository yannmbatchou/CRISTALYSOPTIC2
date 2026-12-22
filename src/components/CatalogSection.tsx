import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  X,
  MessageCircle,
  ArrowUpRight,
  LayoutGrid,
  GalleryHorizontal,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  EYEWEAR_CATALOG,
  FRAME_CATEGORIES,
  CONTACT_INFO,
  type FrameCategory,
  type EyewearItem,
  buildWhatsAppUrl,
} from '../data/siteData';
import { CATEGORY_LABELS_EN, CATALOG_ITEMS_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';

interface CatalogSectionProps {
  externalCategory?: FrameCategory;
  externalSearch?: string;
  expandTrigger?: number;
  defaultExpanded?: boolean;
  onCategoryChange?: (category: FrameCategory) => void;
  onSelectForBooking?: (modelName: string) => void;
}

export function CatalogSection({
  externalCategory,
  externalSearch,
  expandTrigger,
  defaultExpanded = false,
  onCategoryChange,
  onSelectForBooking,
}: CatalogSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [activeCategory, setActiveCategory] = useState<FrameCategory>('Toutes');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'lookbook'>('grid');
  const [selectedItem, setSelectedItem] = useState<EyewearItem | null>(null);

  const getLocalizedItem = (item: EyewearItem) => {
    if (!isEn) return item;
    const en = CATALOG_ITEMS_EN[item.id];
    if (!en) return item;
    return {
      ...item,
      name: en.name || item.name,
      shape: en.shape,
      material: en.material,
      lensCompatibility: en.lensCompatibility,
      description: en.description,
    };
  };

  const getCategoryLabel = (cat: FrameCategory) => (isEn ? CATEGORY_LABELS_EN[cat] : cat);

  useEffect(() => {
    if (externalCategory) {
      setActiveCategory(externalCategory);
    }
  }, [externalCategory]);

  useEffect(() => {
    if (typeof externalSearch === 'string') {
      setQuery(externalSearch);
    }
  }, [externalSearch]);

  useEffect(() => {
    if (expandTrigger && expandTrigger > 0) {
      setIsExpanded(true);
    }
  }, [expandTrigger]);

  const handleSelectCategory = (cat: FrameCategory) => {
    setActiveCategory(cat);
    onCategoryChange?.(cat);
  };

  const handleCollapse = () => {
    setIsExpanded(false);
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EYEWEAR_CATALOG.filter((item) => {
      const matchesCat =
        activeCategory === 'Toutes' || item.category.includes(activeCategory);
      const en = CATALOG_ITEMS_EN[item.id];
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        (en?.name && en.name.toLowerCase().includes(q)) ||
        item.brand.toLowerCase().includes(q) ||
        item.shape.toLowerCase().includes(q) ||
        (en?.shape && en.shape.toLowerCase().includes(q)) ||
        item.material.toLowerCase().includes(q) ||
        (en?.material && en.material.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const activeModalItem = selectedItem ? getLocalizedItem(selectedItem) : null;

  return (
    <section
      id="catalogue"
      className={`bg-[#FAFAFC] ambient-soft border-y border-[#E6E6EC] transition-all duration-300 ${
        isExpanded ? 'py-10 lg:py-14' : 'py-9 lg:py-11'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className={`text-center max-w-2xl mx-auto ${isExpanded ? 'mb-7' : ''}`}>
          <h2 className="font-display text-[clamp(2.2rem,3.8vw,3.2rem)] font-bold tracking-[0.06em] uppercase leading-[1.08] text-[#E30613]">
            Collection
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-[#2A2A32] leading-relaxed">
            {isEn
              ? 'Discover our exclusive selection of frames combining contemporary style and optical precision.'
              : 'Découvrez notre sélection exclusive de montures alliant style contemporain et précision optique.'}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            {!isExpanded ? (
              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                aria-expanded={false}
                aria-controls="collection-panel"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide text-white bg-[#E30613] hover:bg-[#B8040E] rounded-sm shadow-[0_10px_24px_-8px_rgba(227,6,19,0.55)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
              >
                <span>{isEn ? 'View collection' : 'Voir la collection'}</span>
                <span className="text-xs font-medium text-white/80 tabular-nums">
                  ({EYEWEAR_CATALOG.length})
                </span>
                <ChevronDown className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCollapse}
                aria-expanded={true}
                aria-controls="collection-panel"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0E0E11] bg-white border border-[#DCDCE2] hover:border-[#0E0E11] rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
              >
                <span>{isEn ? 'Hide collection' : 'Masquer la collection'}</span>
                <ChevronUp className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </div>

        {isExpanded && (
          <div id="collection-panel" className="panel-transition">
            {/* Search & View Toggle */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-[#6C6C76] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={isEn ? 'Brand, shape, material…' : 'Marque, forme, matière…'}
                    aria-label={isEn ? 'Search the catalog' : 'Rechercher dans le catalogue'}
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#DCDCE2] rounded-sm text-[#0E0E11] placeholder:text-[#8E8E98] focus:outline-none focus:border-[#E30613] transition-colors"
                  />
                </div>

                <div className="inline-flex border border-[#DCDCE2] bg-white p-0.5 rounded-sm self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-pressed={viewMode === 'grid'}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                      viewMode === 'grid'
                        ? 'bg-[#0E0E11] text-white'
                        : 'text-[#44444C] hover:text-[#0E0E11]'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Grid' : 'Grille'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('lookbook')}
                    aria-pressed={viewMode === 'lookbook'}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                      viewMode === 'lookbook'
                        ? 'bg-[#0E0E11] text-white'
                        : 'text-[#44444C] hover:text-[#0E0E11]'
                    }`}
                  >
                    <GalleryHorizontal className="w-3.5 h-3.5" />
                    <span>Lookbook</span>
                  </button>
                </div>
              </div>
            </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-9 border-b border-[#DFDFE6]">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={isEn ? 'Filter by frame type' : 'Filtrer par type de monture'}
          >
            {FRAME_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(category)}
                  className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613] ${
                    isActive
                      ? 'bg-[#E30613] text-white'
                      : 'bg-white text-[#36363D] border border-[#DCDCE2] hover:border-[#0E0E11] hover:text-[#0E0E11]'
                  }`}
                >
                  {getCategoryLabel(category)}
                </button>
              );
            })}
          </div>

          <p className="text-xs sm:text-[13px] text-[#6C6C76] tabular-nums whitespace-nowrap shrink-0">
            {filteredItems.length}{' '}
            {isEn
              ? filteredItems.length > 1
                ? 'models'
                : 'model'
              : filteredItems.length > 1
                ? 'modèles'
                : 'modèle'}
          </p>
        </div>

        {/* Collection Views */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#E4E4E9]">
            <p className="font-display text-2xl text-[#0E0E11]">
              {isEn ? 'No model matches your search' : 'Aucun modèle ne correspond à votre recherche'}
            </p>
            <p className="mt-2 text-sm text-[#6C6C76]">
              {isEn
                ? 'Try another keyword or reset the active filter.'
                : 'Essayez un autre mot-clé ou réinitialisez le filtre actif.'}
            </p>
            <button
              type="button"
              onClick={() => {
                handleSelectCategory('Toutes');
                setQuery('');
              }}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-white bg-[#0E0E11] hover:bg-[#E30613] rounded-sm transition-colors"
            >
              {isEn ? 'Show full collection' : 'Afficher toute la collection'}
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((raw) => {
              const item = getLocalizedItem(raw);
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(raw)}
                  className="group glass-card-light rounded-[10px] overflow-hidden flex flex-col cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E30613]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2F2F4]">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      className={`w-full h-full object-cover ${
                        item.objectPosition || 'object-center'
                      } transition-transform duration-500 group-hover:scale-[1.04]`}
                      fallbackTitle={item.name}
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-[#6C6C76]">
                      <span>{item.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.shape}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-[24px] font-semibold leading-tight text-[#0E0E11] group-hover:text-[#E30613] transition-colors">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm text-[#44444C] line-clamp-2 flex-1">
                      {item.description}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-[#EFEFF2] flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#6C6C76] truncate">
                        {item.category.map(getCategoryLabel).join(' / ')}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E0E11] group-hover:text-[#E30613] whitespace-nowrap shrink-0 transition-colors">
                        <span>{isEn ? 'Discover' : 'Découvrir'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((raw) => {
              const item = getLocalizedItem(raw);
              return (
                <article
                  key={item.id}
                  onClick={() => setSelectedItem(raw)}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#141418] border border-[#DCDCE2] cursor-pointer"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className={`w-full h-full object-cover ${
                      item.objectPosition || 'object-center'
                    } transition-transform duration-700 group-hover:scale-[1.04]`}
                    fallbackTitle={item.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4 text-white">
                    <div>
                      <p className="text-xs text-white/75">
                        {item.brand} · {item.shape}
                      </p>
                      <h3 className="mt-1 font-display text-3xl font-semibold leading-tight group-hover:text-[#FF4D57] transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold border border-white/50 px-3.5 py-2 whitespace-nowrap shrink-0 group-hover:bg-[#E30613] group-hover:border-[#E30613] transition-colors">
                      <span>{isEn ? 'Details' : 'Détails'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={handleCollapse}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#0E0E11] bg-white border border-[#DCDCE2] hover:border-[#0E0E11] rounded-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]"
              >
                <span>{isEn ? 'Hide collection' : 'Masquer la collection'}</span>
                <ChevronUp className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Quick View Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-[2px]"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-eyewear-title"
        >
          <div
            className="bg-white w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[12px] border border-[#E4E4E9] grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-7 bg-[#F3F3F5] relative min-h-[280px] sm:min-h-[380px]">
              <SafeImage
                src={activeModalItem.image}
                alt={activeModalItem.imageAlt}
                className={`w-full h-full object-cover ${
                  activeModalItem.objectPosition || 'object-center'
                }`}
                fallbackTitle={activeModalItem.name}
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E30613]">
                    {activeModalItem.brand}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    aria-label={isEn ? 'Close product details' : 'Fermer la fiche produit'}
                    className="w-9 h-9 -mt-1 -mr-1 inline-flex items-center justify-center text-[#44444C] hover:text-[#0E0E11] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h3
                  id="modal-eyewear-title"
                  className="mt-2 font-display text-3xl font-semibold text-[#0E0E11] leading-tight"
                >
                  {activeModalItem.name}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#44444C]">
                  {activeModalItem.description}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E4E4E9] space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6C6C76]">{isEn ? 'Type' : 'Type'}</dt>
                    <dd className="font-medium text-[#0E0E11] text-right">
                      {activeModalItem.category.map(getCategoryLabel).join(' · ')}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6C6C76]">{isEn ? 'Shape' : 'Forme'}</dt>
                    <dd className="font-medium text-[#0E0E11] text-right">
                      {activeModalItem.shape}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6C6C76]">{isEn ? 'Material' : 'Matière'}</dt>
                    <dd className="font-medium text-[#0E0E11] text-right">
                      {activeModalItem.material}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6C6C76]">{isEn ? 'Lenses' : 'Verres'}</dt>
                    <dd className="font-medium text-[#0E0E11] text-right">
                      {activeModalItem.lensCompatibility}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(
                    CONTACT_INFO.mainWhatsAppDigits,
                    isEn
                      ? `Hello Cristalys Optic, I would like information and to book a fitting for: ${activeModalItem.name} (${activeModalItem.brand}).`
                      : `Bonjour Cristalys Optic, je souhaite avoir des informations et réserver un essayage pour le modèle : ${activeModalItem.name} (${activeModalItem.brand}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isEn ? 'Ask on WhatsApp' : 'Demander sur WhatsApp'}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onSelectForBooking?.(activeModalItem.name);
                    setSelectedItem(null);
                    document.getElementById('rendez-vous')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#0E0E11] border border-[#0E0E11] hover:bg-[#0E0E11] hover:text-white rounded-sm transition-colors"
                >
                  {isEn ? 'Book an in-store fitting' : 'Réserver un essayage en agence'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
