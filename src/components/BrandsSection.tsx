import { ArrowUpRight } from 'lucide-react';
import { BRAND_SHOWCASE, type FrameCategory } from '../data/siteData';
import { BRAND_SHOWCASE_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogos';
import { Reveal } from './Reveal';

interface BrandsSectionProps {
  onSelectBrandFilter?: (query: string, category?: FrameCategory) => void;
}

export function BrandsSection({ onSelectBrandFilter }: BrandsSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section id="marques" className="bg-[#F6F6F8] ambient-soft py-7 lg:py-9 border-y border-[#E6E6EC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E30613] uppercase mb-1.5">
              {isEn ? 'Our Brands & Lens Partners' : 'Nos marques & partenaires verriers'}
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold leading-[1.08] text-[#0D0D10]">
              {isEn ? 'Recognized signatures & labels' : 'Des logos & signatures reconnus'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#4A4A52] max-w-sm">
            {isEn
              ? 'All eyewear brands and partner labs available across our 4 Cristalys Optic agencies.'
              : "Toutes les maisons d'optique et laboratoires partenaires disponibles dans nos 04 agences Cristalys Optic."}
          </p>
        </Reveal>

        <Reveal delay={1} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {BRAND_SHOWCASE.map((brand) => {
            const en = isEn ? BRAND_SHOWCASE_EN[brand.name] : undefined;
            return (
              <button
                key={brand.name}
                type="button"
                onClick={() => {
                  if (brand.filterBrand) {
                    onSelectBrandFilter?.(brand.filterBrand, 'Toutes');
                    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    document.getElementById('rendez-vous')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="card-editorial group text-left glass-card-light rounded-[9px] hover:border-[#E30613] p-3 sm:p-3.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#EFEFF3]">
                    <div className="h-7 flex items-center">
                      <BrandLogo name={brand.name} className="h-6.5 w-auto max-w-[125px]" />
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#9A9AA4] group-hover:text-[#E30613] transition-colors shrink-0" />
                  </div>
                  <p className="text-[11px] font-semibold text-[#E30613]">
                    {en ? en.origin : brand.origin}
                  </p>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[#4A4A52] line-clamp-2">
                  {en ? en.specialty : brand.specialty}
                </p>
              </button>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
