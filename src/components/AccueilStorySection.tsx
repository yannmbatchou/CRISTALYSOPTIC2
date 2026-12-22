import { BRAND_ASSETS, COMMITMENTS } from '../data/siteData';
import { COMMITMENTS_EN } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { SafeImage } from './SafeImage';
import { Reveal, type RevealDelay } from './Reveal';

export function AccueilStorySection() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  return (
    <section id="accueil-salon" className="bg-white py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Highlighted Reception Space: Red Velvet Chairs & Coffee Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <Reveal variant="left" className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col bg-white rounded-[10px] border border-[#E6E6EA] p-2.5 overflow-hidden">
              <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-0 rounded-[7px] overflow-hidden bg-[#16161A]">
                <SafeImage
                  src={BRAND_ASSETS.accueilSalon}
                  alt={
                    isEn
                      ? 'Cristalys Optic reception lounge with red velvet chairs and coffee table'
                      : 'Espace accueil Cristalys Optic avec deux fauteuils velours rouge et table basse'
                  }
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                  fallbackTitle="Cristalys Optic"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6">
                  <p className="font-display text-2xl sm:text-[26px] font-medium text-white leading-snug">
                    {isEn
                      ? 'A lounge designed for attentive care and comfort'
                      : 'Un salon pensé pour votre écoute et votre confort'}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-white/85">
                    {isEn
                      ? 'Personalized welcome · Douala & Yaoundé'
                      : 'Accueil personnalisé · Douala & Yaoundé'}
                  </p>
                </div>
              </div>
              <figcaption className="px-2 pt-3 pb-1 flex items-center justify-between gap-4 text-xs text-[#6E6E77]">
                <span>{isEn ? 'Cristalys Optic Lounge' : "Salon d'accueil Cristalys Optic"}</span>
                <span>
                  {isEn ? 'Warm atmosphere & dedicated advice' : 'Atmosphère conviviale & conseil dédié'}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal variant="right" delay={1} className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#E30613] uppercase mb-4">
              {isEn ? 'About us' : 'À propos de nous'}
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-semibold leading-[1.1] text-[#111114] text-balance">
              {isEn
                ? 'A warm welcome, constant medical precision'
                : 'Un accueil chaleureux, une exigence médicale constante'}
            </h2>

            {isEn ? (
              <>
                <p className="mt-6 text-[15px] sm:text-base leading-[1.7] text-[#4A4A52]">
                  Founded in 2003 in Cameroon, Cristalys Optic is a trusted network in medical
                  optics and eyewear. With more than{' '}
                  <strong className="font-semibold text-[#111114] tabular-nums">
                    15,000 clients cared for
                  </strong>
                  , our brand combines medical expertise, eyewear styling advice and modern
                  technology to look after your sight every day.
                </p>

                <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#4A4A52]">
                  Our teams of opticians in Douala &amp; Yaoundé partner with recognized
                  laboratories to guarantee high-precision corrective lenses and meticulous fitting
                  inside our workshops.
                </p>
              </>
            ) : (
              <>
                <p className="mt-6 text-[15px] sm:text-base leading-[1.7] text-[#4A4A52]">
                  Fondé en 2003 au Cameroun, Cristalys Optic est un réseau de référence dans le
                  domaine de l&apos;optique médicale et de la lunetterie. Avec plus de{' '}
                  <strong className="font-semibold text-[#111114] tabular-nums">
                    15 000 clients accompagnés
                  </strong>
                  , notre enseigne conjugue expertise médicale, conseil esthétique en visagisme et
                  technologies de pointe pour prendre soin de votre vue au quotidien.
                </p>

                <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#4A4A52]">
                  Nos équipes d&apos;opticiens à Douala &amp; Yaoundé travaillent en partenariat
                  avec des laboratoires reconnus afin de vous garantir des verres correcteurs de
                  haute précision et un montage réalisé avec rigueur dans nos ateliers.
                </p>
              </>
            )}

            <div className="mt-8 pt-6 border-t border-[#E6E6EA] flex items-center gap-5">
              <div className="w-20 h-24 shrink-0 rounded-[8px] overflow-hidden bg-[#F7F7F8] border border-[#E6E6EA]">
                <SafeImage
                  src={BRAND_ASSETS.pdgPortrait}
                  alt="PDG Cristalys Optic"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="PDG Cristalys Optic"
                />
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E30613]">
                  {isEn ? 'CEO · Founder' : 'PDG · Fondatrice'}
                </p>
                <p className="font-display text-xl font-semibold text-[#111114] leading-tight">
                  {isEn ? 'CEO Cristalys Optic' : 'PDG Cristalys Optic'}
                </p>
                <p className="mt-1 text-sm text-[#6E6E77] leading-relaxed">
                  {isEn
                    ? '“Every gaze deserves attentive listening, honest guidance and crystal-clear lenses.”'
                    : "« Chaque regard mérite une écoute attentive, un conseil sincère et des verres d'une netteté irréprochable. »"}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Mission & 4 Commitments */}
        <div className="mt-20 pt-14 border-t border-[#E6E6EA]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#E30613] uppercase mb-2">
                {isEn ? 'Our mission' : 'Notre mission'}
              </p>
              <h3 className="font-display text-3xl sm:text-[34px] font-semibold text-[#111114]">
                {isEn ? 'Our everyday commitments' : 'Nos engagements au quotidien'}
              </h3>
            </div>
            <p className="text-sm text-[#6E6E77] max-w-md">
              {isEn
                ? 'Attentive care from your first eye exam through lasting frame maintenance.'
                : "Un suivi attentif de l'examen initial jusqu'à l'entretien de vos montures."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {COMMITMENTS.map((item, idx) => {
              const en = isEn ? COMMITMENTS_EN[item.number] : undefined;
              return (
                <Reveal key={item.number} delay={((idx + 1) as RevealDelay)} className="pt-5 border-t border-[#111114]/15">
                  <span className="font-display text-2xl font-semibold text-[#E30613] tabular-nums">
                    {item.number}.
                  </span>
                  <h4 className="mt-3 text-base font-semibold text-[#111114] leading-snug">
                    {en ? en.title : item.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A52]">
                    {en ? en.description : item.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
